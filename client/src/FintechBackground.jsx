
import { useEffect, useRef } from "react";
import "./FintechBackground.css";

export default function FintechBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];

    const mouse = {
      x: null,
      y: null,
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      particles = [];

      const count = Math.min(
        80,
        Math.floor(window.innerWidth / 15)
      );

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      // Particles
      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;

        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "rgba(0, 255, 180, 0.7)";
        ctx.fill();
      });

      // Connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx =
            particles[i].x - particles[j].x;

          const dy =
            particles[i].y - particles[j].y;

          const distance = Math.sqrt(
            dx * dx + dy * dy
          );

          if (distance < 130) {
            const opacity = 1 - distance / 130;

            ctx.beginPath();

            ctx.moveTo(
              particles[i].x,
              particles[i].y
            );

            ctx.lineTo(
              particles[j].x,
              particles[j].y
            );

            ctx.strokeStyle = `rgba(0, 255, 180, ${
              opacity * 0.18
            })`;

            ctx.stroke();
          }
        }
      }

      // Mouse glow
      if (mouse.x !== null) {
        const gradient =
          ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            250
          );

        gradient.addColorStop(
          0,
          "rgba(0, 255, 180, 0.10)"
        );

        gradient.addColorStop(
          1,
          "rgba(0, 255, 180, 0)"
        );

        ctx.fillStyle = gradient;

        ctx.fillRect(
          mouse.x - 250,
          mouse.y - 250,
          500,
          500
        );
      }

      animationId =
        requestAnimationFrame(animate);
    };

    const mouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const mouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    window.addEventListener(
      "mousemove",
      mouseMove
    );
    window.addEventListener(
      "mouseleave",
      mouseLeave
    );

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        resize
      );

      window.removeEventListener(
        "mousemove",
        mouseMove
      );

      window.removeEventListener(
        "mouseleave",
        mouseLeave
      );
    };
  }, []);

  return (
    <>
      <div className="fintech-grid" />

      <canvas
        ref={canvasRef}
        className="fintech-canvas"
      />
    </>
  );
}

