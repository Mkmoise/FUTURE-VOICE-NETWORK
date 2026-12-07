
"use client";

import { useEffect, useRef } from "react";

const random = (min, max) => Math.random() * (max - min) + min;

export default function FestiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame;
    let stars = [];
    let rockets = [];
    let particles = [];
    let nextLaunch = 0;

    const gold = "#F5D27B";
    const white = "#FFFDF5";
    const champagne = "#E8C98A";
    const silver = "#E7E3D9";

    const fireworkColors = [gold, white, champagne, silver];

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      stars = Array.from({ length: 105 }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(1.2, 2.3),
        phase: random(0, Math.PI * 2),
        speed: random(0.0005, 0.0018),
        rotation: random(0, Math.PI),
      }));
    }

    function drawStar(x, y, radius, rotation, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = radius * 5;

      ctx.beginPath();
      ctx.moveTo(0, -radius * 1.9);
      ctx.quadraticCurveTo(radius * 0.16, -radius * 0.16, radius * 1.9, 0);
      ctx.quadraticCurveTo(radius * 0.16, radius * 0.16, 0, radius * 1.9);
      ctx.quadraticCurveTo(-radius * 0.16, radius * 0.16, -radius * 1.9, 0);
      ctx.quadraticCurveTo(-radius * 0.16, -radius * 0.16, 0, -radius * 1.9);
      ctx.fill();

      ctx.restore();
    }

    function drawStars(time) {
      stars.forEach((star) => {
        const sparkle =
          0.25 + (Math.sin(time * star.speed + star.phase) + 1) * 0.3;

        drawStar(
          star.x,
          star.y,
          star.radius,
          star.rotation,
          white,
          sparkle
        );
      });

      // Signature white-and-gold star near the navigation
      const sparkle = (Math.sin(time * 0.0035) + 1) / 2;
      const size = 11 + sparkle * 5;
      const color = sparkle > 0.48 ? white : gold;
      const x = width - 58;
      const y = 85;

      drawStar(
        x,
        y,
        size,
        0,
        color,
        0.72 + sparkle * 0.28
      );

      // Fine rays around the signature star
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 0.00012);
      ctx.globalAlpha = 0.35 + sparkle * 0.5;
      ctx.strokeStyle = sparkle > 0.48 ? white : gold;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = gold;
      ctx.shadowBlur = 16;

      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -size * 1.5);
        ctx.lineTo(0, -size * 2.2);
        ctx.stroke();
      }

      ctx.restore();
    }

    function createParticle(x, y, angle, speed, color, options = {}) {
      particles.push({
        x,
        y,
        oldX: x,
        oldY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: options.decay ?? random(0.006, 0.011),
        radius: options.radius ?? random(1.2, 2.4),
        color,
        gravity: options.gravity ?? 0.025,
        drag: options.drag ?? 0.986,
      });
    }

    function burst(x, y, color) {
      const count = 125;
      const offset = random(0, Math.PI * 2);

      // Main large spherical explosion
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + offset;
        const speed = random(3.2, 7.2);

        createParticle(x, y, angle, speed, color, {
          radius: random(1.5, 2.8),
          decay: random(0.005, 0.008),
          gravity: 0.022,
        });
      }

      // Bright inner ring
      for (let i = 0; i < 48; i++) {
        const angle = (Math.PI * 2 * i) / 48 + offset;
        const speed = random(1.5, 3.2);

        createParticle(x, y, angle, speed, white, {
          radius: random(1.2, 2.1),
          decay: random(0.009, 0.014),
          gravity: 0.018,
        });
      }

      // Fine glittering sparks
      for (let i = 0; i < 35; i++) {
        const angle = random(0, Math.PI * 2);
        const speed = random(2, 6.5);

        createParticle(x, y, angle, speed, champagne, {
          radius: random(0.8, 1.5),
          decay: random(0.012, 0.019),
          gravity: 0.035,
        });
      }
    }

    function launch() {
      const x = random(width * 0.16, width * 0.84);

      rockets.push({
        x,
        y: height + 5,
        targetY: random(height * 0.16, height * 0.43),
        speed: random(5, 7.5),
        color: fireworkColors[
          Math.floor(Math.random() * fireworkColors.length)
        ],
        trail: [],
      });
    }

    function animate(time) {
      ctx.clearRect(0, 0, width, height);

      drawStars(time);

      if (time >= nextLaunch) {
        launch();
        nextLaunch = time + random(4500, 7000);
      }

      // Firework rockets
      rockets = rockets.filter((rocket) => {
        rocket.y -= rocket.speed;

        rocket.trail.push({ x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 7) rocket.trail.shift();

        rocket.trail.forEach((point, index) => {
          ctx.globalAlpha = (index + 1) / rocket.trail.length * 0.65;
          ctx.fillStyle = rocket.color;
          ctx.shadowColor = rocket.color;
          ctx.shadowBlur = 12;

          ctx.beginPath();
          ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        if (rocket.y <= rocket.targetY) {
          burst(rocket.x, rocket.y, rocket.color);
          return false;
        }

        return true;
      });

      // Expanding firework trails
      particles = particles.filter((particle) => {
        particle.oldX = particle.x;
        particle.oldY = particle.y;

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vx *= particle.drag;
        particle.vy = particle.vy * particle.drag + particle.gravity;
        particle.alpha -= particle.decay;

        if (particle.alpha <= 0) return false;

        ctx.globalAlpha = particle.alpha;
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = particle.radius;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = 10;

        ctx.beginPath();
        ctx.moveTo(particle.oldX, particle.oldY);
        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();

        ctx.globalAlpha = particle.alpha * 0.9;
        ctx.fillStyle = particle.color;

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius * 0.8,
          0,
          Math.PI * 2
        );
        ctx.fill();

        return true;
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      frame = requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener("resize", resize);

    nextLaunch = performance.now() + 1200;
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 1,
        zIndex: 50,
      }}
    />
  );
}
