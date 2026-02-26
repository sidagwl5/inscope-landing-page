"use client";

import React, { useEffect, useRef } from "react";

interface Meteor {
  x: number;
  y: number;
  length: number;
  opacity: number;
  speed: number;
  angle: number;
  width: number;
  colorStr: string;
}

// Dark Blue variants to match the global theme (`#1d4ed8` base), plus brighter variants for pop
const meteorColors = [
  "29, 78, 216", // Base Dark Blue
  "30, 58, 138", // Darker Blue
  "37, 99, 235", // Lighter Blue
  "59, 130, 246", // Lightest Blue
  "0, 240, 255", // Bright Cyan (Pop color)
  "96, 165, 250", // Soft Sky Blue
];

const MeteorShower = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let mtors: Meteor[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      // Ensure we cover the parent container
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const createMeteor = (): Meteor => {
      // Start mostly from the top edge, occasionally from the right edge
      const isTop = Math.random() > 0.3;
      const colorIndex = Math.floor(Math.random() * meteorColors.length);
      return {
        x: isTop ? Math.random() * canvas.width : canvas.width,
        y: isTop ? -100 : Math.random() * (canvas.height / 2),
        // Longer meteors for visibility
        length: Math.random() * 120 + 40,
        // Higher base opacity for visibility
        opacity: Math.random() * 0.4 + 0.3,
        // Drastically reduced speed (0.5 to 2px per frame)
        speed: Math.random() * 1.5 + 0.5,
        angle: (Math.PI / 180) * 45, // 45 degrees strictly (down-left)
        // Slightly thicker
        width: Math.random() * 1.5 + 1,
        colorStr: meteorColors[colorIndex],
      };
    };

    // Initial meteors
    for (let i = 0; i < 20; i++) {
      mtors.push({
        ...createMeteor(),
        // Randomize initial positions so they aren't all at the top initially
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
      });
    }

    const draw = () => {
      // Clear with extreme slight fade for trails, or just clear completely
      // A full clear is often cleaner for strict line-art meteors
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      mtors.forEach((m) => {
        // Calculate end points based on angle and length
        // Angle 45 down-left means x decreases, y increases
        const endX = m.x - Math.cos(m.angle) * m.length;
        const endY = m.y + Math.sin(m.angle) * m.length;

        // Draw meteor gradient line
        const gradient = ctx.createLinearGradient(m.x, m.y, endX, endY);
        // Fade tail using the random variant color
        gradient.addColorStop(0, `rgba(${m.colorStr}, 0)`);
        // Bright head using the random variant color + higher opacity
        gradient.addColorStop(1, `rgba(${m.colorStr}, ${m.opacity + 0.5})`);

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(endX, endY);
        ctx.lineWidth = m.width;
        ctx.strokeStyle = gradient;
        ctx.stroke();

        // Star-shaped head (4-point sparkle)
        const size = m.width * 2.5; // Smaller sparkle size
        ctx.beginPath();
        // Top point
        ctx.moveTo(endX, endY - size);
        // Curve to right point
        ctx.quadraticCurveTo(endX, endY, endX + size, endY);
        // Curve to bottom point
        ctx.quadraticCurveTo(endX, endY, endX, endY + size);
        // Curve to left point
        ctx.quadraticCurveTo(endX, endY, endX - size, endY);
        // Curve back to top point
        ctx.quadraticCurveTo(endX, endY, endX, endY - size);

        // Much brighter opacity (1.0 or near 1.0) compared to the tail's opacity base
        const brightOpacity = Math.min(1, m.opacity + 0.6);
        ctx.fillStyle = `rgba(${m.colorStr}, ${brightOpacity})`;
        ctx.fill();

        // Move meteor
        m.x -= Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;

        // Reset if out of bounds (bottom or left edge)
        if (endY > canvas.height + 100 || endX < -100) {
          Object.assign(m, createMeteor());
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }} // Boosted overall opacity
    />
  );
};

export default MeteorShower;
