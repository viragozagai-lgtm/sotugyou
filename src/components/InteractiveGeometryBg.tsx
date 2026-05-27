"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
}

export default function InteractiveGeometryBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const mouse = { x: -1000, y: -1000, active: false };

    // 高解像度ディスプレイ対応（Retina対応）
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      initParticles(rect.width, rect.height);
    };

    const initParticles = (width: number, height: number) => {
      particles = [];
      // 画面の面積に応じて粒子数を動的に変更（負荷軽減）
      const area = width * height;
      const count = Math.min(Math.floor(area / 9000), 100);

      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 2 + 1;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: radius,
          baseRadius: radius,
        });
      }
    };

    const drawLine = (p1: Particle, p2: Particle, dist: number, maxDist: number) => {
      if (!ctx) return;
      const alpha = (1 - dist / maxDist) * 0.25;
      
      // グレー基調に馴染むシルバーホワイトと、微かなサイバーブルーの混合グラデーション
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(200, 220, 255, ${alpha})`;
      ctx.lineWidth = (1 - dist / maxDist) * 0.8;
      ctx.stroke();
    };

    const updateAndDraw = () => {
      if (!ctx || !canvas) return;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      // パーティクルの更新と描画
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // 壁での跳ね返り
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // マウスインタラクション（吸着とサイズ変化）
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 150;

          if (dist < maxDist) {
            // マウス方向に微弱に引っ張る
            const force = (maxDist - dist) / maxDist;
            p.x += (dx / dist) * force * 0.4;
            p.y += (dy / dist) * force * 0.4;
            // 近くの粒子を少し大きくする
            p.radius = p.baseRadius + force * 2.5;
          } else {
            p.radius = Math.max(p.radius - 0.1, p.baseRadius);
          }
        } else {
          p.radius = Math.max(p.radius - 0.1, p.baseRadius);
        }

        // 描画（ソフトな光をまとうシルバーの点）
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 225, 235, ${mouse.active ? 0.8 : 0.6})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(200, 220, 255, 0.4)";
        ctx.fill();
        ctx.shadowBlur = 0; // 他の描画に影が影響しないようにリセット
      });

      // パーティクル同士を結ぶ線の描画
      const maxLineDist = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxLineDist) {
            drawLine(p1, p2, dist, maxLineDist);
          }
        }

        // マウスとパーティクルを結ぶ線
        if (mouse.active) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxMouseDist = 150;

          if (dist < maxMouseDist) {
            const alpha = (1 - dist / maxMouseDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            // マウスとの接続線は少しだけ青みがかった上品なシルバー
            ctx.strokeStyle = `rgba(150, 210, 255, ${alpha})`;
            ctx.lineWidth = (1 - dist / maxMouseDist) * 1.2;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    // イベントリスナーの登録
    window.addEventListener("resize", resizeCanvas);
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    canvas.addEventListener("touchmove", handleTouchMove);
    canvas.addEventListener("touchend", handleMouseLeave);

    // 初回起動
    resizeCanvas();
    updateAndDraw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
        canvas.removeEventListener("touchmove", handleTouchMove);
        canvas.removeEventListener("touchend", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none block z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
