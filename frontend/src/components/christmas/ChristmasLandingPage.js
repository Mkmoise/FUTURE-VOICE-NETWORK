"use client";

import { useEffect, useRef, useState } from "react";
import ChristmasNavigation from "./ChristmasNavigation";
import styles from "./ChristmasLandingPage.module.css";

const random = (min, max) => Math.random() * (max - min) + min;

function Fireworks() {
  const canvasRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [launchSignal, setLaunchSignal] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame;
    let lastLaunch = 0;
    let particles = [];
    let rockets = [];
    let running = true;

    const colors = [
      "#f5d27b",
      "#ffffff",
      "#75baff",
      "#ff8292",
      "#c7a0ff",
      "#8ce5d1",
    ];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const burst = (x, y, color) => {
      const count = Math.floor(random(55, 85));
      const shape = Math.random() > 0.5 ? 2 : 1;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = random(1.1, 4.1) * shape;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: random(0.009, 0.018),
          radius: random(1.1, 2.4),
          color,
          gravity: 0.025,
        });
      }
    };

    const launch = (x, targetY) => {
      rockets.push({
        x,
        y: height + 8,
        targetY,
        speed: random(5, 7),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    const launchRandom = () => {
      launch(random(width * 0.12, width * 0.88), random(height * 0.12, height * 0.53));
    };

    const animate = (time) => {
      if (!running) return;

      ctx.clearRect(0, 0, width, height);

      if (!paused && time - lastLaunch > random(700, 1150)) {
        launchRandom();

        if (Math.random() > 0.55) {
          launchRandom();
        }

        lastLaunch = time;
      }

      rockets = rockets.filter((rocket) => {
        rocket.y -= rocket.speed;

        ctx.beginPath();
        ctx.moveTo(rocket.x, rocket.y + 13);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.strokeStyle = rocket.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (rocket.y <= rocket.targetY) {
          burst(rocket.x, rocket.y, rocket.color);
          return false;
        }

        return true;
      });

      particles = particles.filter((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += particle.gravity;
        particle.vx *= 0.99;
        particle.vy *= 0.99;
        particle.alpha -= particle.decay;

        if (particle.alpha <= 0) return false;

        ctx.globalAlpha = particle.alpha;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = particle.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        return true;
      });

      ctx.globalAlpha = 1;
      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(animate);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [paused, launchSignal]);

  const launchNow = () => {
    setPaused(false);
    setLaunchSignal((value) => value + 1);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className={styles.fireworksCanvas}
        aria-hidden="true"
      />
      <div className={styles.controls}>
        <button className={styles.launchButton} onClick={launchNow}>
          Launch fireworks <span aria-hidden="true">✦</span>
        </button>
        <button
          className={styles.pauseButton}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </>
  );
}

function Snowfall() {
  return (
    <div className={styles.snowfall} aria-hidden="true">
      {Array.from({ length: 32 }, (_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${(index % 9) * -1.7}s`,
            animationDuration: `${9 + (index % 8) * 1.5}s`,
            opacity: 0.25 + (index % 5) * 0.12,
          }}
        />
      ))}
    </div>
  );
}

export default function ChristmasLandingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.skyGlow} aria-hidden="true" />
      <Fireworks />
      <Snowfall />

      <div className={styles.content}>
        <ChristmasNavigation />

        <main>
          <section className={styles.hero}>
            <p className={styles.eyebrow}>FUTURE VOICE NETWORK</p>

            <div
              className={`${styles.decorativeStar} ${styles.glowingStar}`}
              aria-hidden="true"
            >
              ✦
            </div>

            <h1>
              A Season of Hope
              <span>&amp; Celebration</span>
            </h1>

            <p className={styles.heroMessage}>
              May this season bring hope, joy and brighter possibilities.
            </p>

            <div className={styles.heroRule}>
              <span />
              <span className={styles.ruleStar}>✦</span>
              <span />
            </div>

            <p className={styles.heroFootnote}>
              A LITTLE LIGHT <span>·</span> A LITTLE HOPE{" "}
              <span>·</span> A BRIGHTER TOMORROW
            </p>

          </section>

          <h2>Celebrating hope and brighter possibilities</h2>
        </main>

        <footer className={styles.footer}>
          <span>FUTURE VOICE NETWORK</span>
          <span>Hope · Education · Possibility</span>
          <span>© 2026 Future Voice Network</span>
        </footer>
      </div>
    </div>
  );
}
