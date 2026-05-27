"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Loader2, Maximize2, Volume2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MovieTheaterModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoSrc: string;
  title: string;
  description: string;
}

export default function MovieTheaterModal({
  isOpen,
  onClose,
  videoSrc,
  title,
  description,
}: MovieTheaterModalProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // モーダルが開いている間、背後のスクロールをロックする
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESCキーで閉じる処理
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleCanPlay = () => {
    setIsLoading(false);
  };

  const handleWaiting = () => {
    setIsLoading(true);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-neutral-950/80 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* モーダルコンテンツ本体 */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-neutral-800/80 bg-neutral-900 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()} // クリックイベントが背後へ突き抜けないように
          >
            {/* 上部ヘッダー（タイトルと閉じるボタン） */}
            <div className="absolute top-0 inset-x-0 h-16 flex items-center justify-between px-6 bg-gradient-to-b from-neutral-950/80 to-transparent z-30 pointer-events-none">
              <h4 className="text-lg font-bold text-white tracking-wide truncate max-w-[80%] pointer-events-auto">
                {title}
              </h4>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-neutral-950/40 hover:bg-neutral-800/80 text-neutral-300 hover:text-white border border-neutral-800/40 pointer-events-auto transition-all duration-200"
                aria-label="閉じる"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* ビデオプレイヤーコンテナ */}
            <div className="relative aspect-video w-full bg-neutral-950 flex items-center justify-center">
              {(() => {
                const getYouTubeId = (url: string) => {
                  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
                  const match = url.match(regExp);
                  return (match && match[2].length === 11) ? match[2] : null;
                };
                const youtubeId = getYouTubeId(videoSrc);

                if (youtubeId) {
                  return (
                    <iframe
                      src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                      className="w-full h-full border-0 z-10"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      title={title}
                      onLoad={() => setIsLoading(false)}
                    />
                  );
                }

                return (
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    preload="auto"
                    onCanPlay={handleCanPlay}
                    onWaiting={handleWaiting}
                    onPlay={() => setIsLoading(false)}
                    onError={handleError}
                  />
                );
              })()}

              {/* ローディングスピナー（バッファリング中も表示） */}
              {isLoading && (
                <div className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-20">
                  <Loader2 className="w-10 h-10 text-neutral-400 animate-spin" />
                  <p className="text-xs font-mono text-neutral-400">LOADING CINEMATIC STREAM...</p>
                </div>
              )}

              {/* 再生エラー時の表示 */}
              {hasError && (
                <div className="absolute inset-0 bg-neutral-950/90 flex flex-col items-center justify-center p-6 text-center gap-4 z-20 border border-red-950/40">
                  <ShieldAlert className="w-12 h-12 text-red-500" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">動画の読み込みに失敗しました</p>
                    <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
                      動画ファイルが正しいパスに存在しないか、対応していないフォーマットの可能性があります。
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setHasError(false);
                      setIsLoading(true);
                      videoRef.current?.load();
                    }}
                    className="px-4 py-2 text-xs font-mono rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 transition-colors"
                  >
                    再試行する
                  </button>
                </div>
              )}
            </div>


            {/* 下部情報バー */}
            <div className="p-6 md:p-8 bg-neutral-900 border-t border-neutral-800/60 space-y-3">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
                <span className="flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" />
                  Stereo
                </span>
                <span className="flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5" />
                  1080P Full HD
                </span>
              </div>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                {description}
              </p>
            </div>

            {/* シネマティックなデジタル装飾 */}
            <div className="absolute top-16 left-0 w-2 h-10 border-l border-neutral-700 pointer-events-none" />
            <div className="absolute top-16 right-0 w-2 h-10 border-r border-neutral-700 pointer-events-none" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

