"use client";

import React, { useRef, useState } from "react";
import { Play, Calendar, MapPin, Cpu } from "lucide-react";

interface MovieCardProps {
  title: string;
  description: string;
  videoSrc?: string; // プレビュー用動画（ローカルmp4）
  youtubeUrl: string; // YouTubeの動画URL
  tags: string[];
  duration: string;
  location?: string;
  dateRange?: string;
  onPlayClick: () => void;
}

export default function MovieCard({
  title,
  description,
  videoSrc,
  youtubeUrl,
  tags,
  duration,
  location,
  dateRange,
  onPlayClick,
}: MovieCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youtubeId = getYouTubeId(youtubeUrl);
  const thumbnailUrl = youtubeId
    ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
    : "";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    const rX = -mouseY * 15;
    const rY = mouseX * 15;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoSrc && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    if (videoSrc && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onPlayClick}
      className="relative w-full h-[480px] rounded-2xl cursor-pointer overflow-hidden transition-all duration-300 ease-out shadow-2xl border border-neutral-700/40 bg-neutral-900/60 backdrop-blur-md"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* カード内の背景装飾 */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/30 to-transparent z-10 pointer-events-none" />

      {/* ホバー時の極細ネオングロー効果 */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out pointer-events-none z-10"
        style={{
          opacity: isHovered ? 0.15 : 0,
          background: "radial-gradient(circle at 50% 50%, rgba(100, 200, 255, 0.4) 0%, transparent 70%)",
        }}
      />

      {/* 動画プレビュー・サムネイルエリア */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-neutral-950">
        {/* YouTubeのサムネイル画像を背景として表示 */}
        {thumbnailUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnailUrl}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 ease-out"
            style={{
              transform: isHovered ? "scale(1.08)" : "scale(1.0)",
            }}
          />
        )}

        {/* ローカルプレビュー用動画（もし指定されている場合） */}
        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? "opacity-70" : "opacity-0"}`}
            muted
            loop
            playsInline
            preload="none"
          />
        )}
        
        {/* 未ホバー時またはローディング時のシックなグリッドオーバーレイ */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
      </div>


      {/* コンテンツエリア (3D効果のためにtranslateZを適用) */}
      <div
        className="absolute inset-0 p-8 flex flex-col justify-between z-20"
        style={{ transform: "translateZ(50px)" }}
      >
        {/* 上部タグと詳細情報 */}
        <div className="flex justify-between items-start">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-mono rounded-full bg-neutral-800/80 text-neutral-300 border border-neutral-700/50 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-xs font-mono text-neutral-400 px-2 py-1 rounded bg-neutral-950/40 backdrop-blur-sm border border-neutral-800/30">
            {duration}
          </span>
        </div>

        {/* 中央の再生アクションガイド（ホバー時に浮かび上がる） */}
        <div className="flex justify-center items-center my-auto">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-neutral-300/80 bg-neutral-950/50 backdrop-blur-md transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            style={{
              transform: isHovered ? "scale(1.15) translateZ(30px)" : "scale(1)",
              borderColor: isHovered ? "#ffffff" : "rgba(200, 220, 255, 0.7)",
              boxShadow: isHovered
                ? "0 0 25px rgba(255, 255, 255, 0.3), inset 0 0 15px rgba(255, 255, 255, 0.2)"
                : "0 0 15px rgba(255, 255, 255, 0.1)",
            }}
          >
            <Play
              className="w-6 h-6 text-neutral-200 fill-neutral-200 ml-1 transition-all duration-300"
              style={{
                transform: isHovered ? "scale(1.1)" : "scale(1)",
                color: isHovered ? "#ffffff" : "#e5e5e5",
              }}
            />
          </div>
        </div>

        {/* 下部テキストとメタデータ */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h3
              className="text-2xl font-bold text-white tracking-wide transition-colors duration-300"
              style={{
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {title}
            </h3>
            <p className="text-sm text-neutral-300 line-clamp-2 font-light leading-relaxed">
              {description}
            </p>
          </div>

          <div className="pt-3 border-t border-neutral-800/60 flex flex-wrap gap-y-2 gap-x-4 text-xs font-mono text-neutral-400">
            {location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                <span>{location}</span>
              </div>
            )}
            {dateRange && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                <span>{dateRange}</span>
              </div>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <Cpu className="w-3.5 h-3.5 text-neutral-500" />
              <span>Interactive</span>
            </div>
          </div>
        </div>
      </div>

      {/* カードの角のデジタル装飾 */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neutral-600 pointer-events-none" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-neutral-600 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-neutral-600 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neutral-600 pointer-events-none" />
    </div>
  );
}
