"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Film, Award, Layers, Sun, ChevronDown, CheckCircle2 } from "lucide-react";
import InteractiveGeometryBg from "@/components/InteractiveGeometryBg";
import MovieCard from "@/components/MovieCard";
import MovieTheaterModal from "@/components/MovieTheaterModal";

interface SelectedVideo {
  src: string;
  title: string;
  description: string;
}

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<SelectedVideo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlayVideo = (src: string, title: string, description: string) => {
    setSelectedVideo({ src, title, description });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // フェードインアニメーションの定義
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };


  return (
    <div className="relative min-h-screen text-neutral-100 flex flex-col justify-between overflow-hidden">
      {/* 幾何学Canvas背景 */}
      <InteractiveGeometryBg />

      {/* ナビゲーションヘッダー */}
      <header className="relative z-10 w-full border-b border-neutral-800/40 bg-neutral-950/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <Film className="w-5 h-5 text-neutral-300" />
            </div>
            <div>
              <span className="text-sm font-mono tracking-widest text-neutral-400 block">GRADUATION WORK</span>
              <span className="text-base font-bold text-white tracking-wide">卒業制作発表</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-mono text-neutral-400">
            <span className="px-3 py-1 rounded bg-neutral-900 border border-neutral-800/60">
              SESSION: 2025 - 2026
            </span>
            <span className="px-3 py-1 rounded bg-neutral-900 border border-neutral-800/60">
              TERM: 6 MONTHS
            </span>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-32">

        {/* ヒーローセクション */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center md:text-left space-y-8 max-w-4xl pt-8"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/60 border border-neutral-800 text-xs font-mono text-neutral-300 backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 text-neutral-400" />
            <span>職業訓練校 卒業制作発表 公開ページ</span>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              MITAKA 3D <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 via-neutral-100 to-neutral-400">
                &amp; WEATHER <br />2025/12/1-2026/5/31
              </span>
            </h1>
            <p className="text-lg md:text-xl font-light text-neutral-300 max-w-3xl leading-relaxed">
              こんにちは。pythonで卒業制作をしました。立体で再現した三鷹に、半年の経過を表現しました。
              三鷹駅周辺の3D都市モデルと、開校期間の気象・太陽軌道シミュレーションを映像で公開します。
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">

          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex justify-center pt-8 animate-bounce"
          >
            <a href="#concept" aria-label="コンテンツへスクロール">
              <ChevronDown className="w-6 h-6 text-neutral-500 hover:text-neutral-300 transition-colors" />
            </a>
          </motion.div>
        </motion.section>

        {/* 制作コンセプト・概要セクション */}
        <section id="concept" className="scroll-mt-24 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-wider text-white">PROJECT OVERVIEW</h2>
            <div className="w-12 h-1 bg-neutral-700 mx-auto" />
            <p className="text-sm font-light text-neutral-400 leading-relaxed">
              現実世界の静的データ（都市地理）と動的データ（日々の気候・天候情報）のを統合して、
              デジタル空間においてシミュレーションと都市の情報を集結させたアプリ制作の第一歩と考えています。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* コンセプトカード1 */}
            <div className="p-8 rounded-2xl border border-neutral-800/40 bg-neutral-950/40 backdrop-blur-md space-y-6">
              <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <Layers className="w-6 h-6 text-neutral-300" />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white">01: 都市の立体再構築</h3>
                <p className="text-sm font-light text-neutral-300 leading-relaxed">
                  「三鷹周辺の3D化」では、オープンな地理情報データや都市計画図などを統合し、建物の高低差やテクスチャ、街の景観データをデジタル空間上に再現しました。
                  三鷹駅周辺の都市景観を3Dツールを用いて構築した記録です。
                </p>
              </div>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>地理院地図オープンデータの処理</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>Blenderによる最適化とモデリングの統合</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>建物アセット配置と景観レンダリング</span>
                </li>
              </ul>
            </div>

            {/* コンセプトカード2 */}
            <div className="p-8 rounded-2xl border border-neutral-800/40 bg-neutral-950/40 backdrop-blur-md space-y-6">
              <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <Sun className="w-6 h-6 text-neutral-300" />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white">02: 時間と自然の仮想再現</h3>
                <p className="text-sm font-light text-neutral-300 leading-relaxed">
                  「2025/12/1開校式〜2026/5/31修了式までの気候再現」では、私たちが学んだ半年間の「空と気候」「日の入、日の出」をシミュレーションしました。
                  開校式から現在、そして修了までの毎日の気象データ、日の出・日の入り時刻、季節の進みによる太陽光線の入射角変化を三鷹市の緯度経度情報から、可視化した映像です。
                </p>
              </div>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>2025/12/1 - 2026/5/31 の気象アーカイブ統合</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>緯度・経度算出アルゴリズムによる太陽方位の再現</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neutral-500" />
                  <span>日の出から日の入りまでのライティング変化</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 動画シアター・セクション */}
        <section id="theater" className="scroll-mt-24 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-wider text-white">THEATER</h2>
            <div className="w-12 h-1 bg-neutral-700 mx-auto" />
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              CLICK CARDS TO WATCH FULL SCREEN
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* 動画カード1: 三鷹周辺 of 3D化 */}
            <MovieCard
              title="動画① 三鷹周辺の3D都市再現"
              description="三鷹駅周辺のオープンデータを活用し、高精度なデジタルツイン（3D都市モデル）を再構築。建物のボリューム配置やディテール造形を統合した迫力の立体景観をご覧いただけます。"
              videoSrc="/movie/①三鷹駅出力.mp4"
              youtubeUrl="https://www.youtube.com/watch?v=JF1w9m8dHkA"
              tags={["3D都市モデル", "Plateau", "Blender"]}
              duration="0:33"
              location="東京都三鷹市 三鷹駅周辺"
              onPlayClick={() =>
                handlePlayVideo(
                  "https://www.youtube.com/watch?v=JF1w9m8dHkA",
                  "動画① 三鷹周辺の3D都市再現",
                  "三鷹駅周辺の建物配置、GISオープンデータ、地形データをBlender等で取り込み、3Dモデリングおよびカメラワークアニメーションとして出力した作品です。都市の立体感、高密度なレイアウトを余すことなく再現しています。"
                )
              }
            />


            {/* 動画カード2: 天候・日の出日の入り再現 */}
            <MovieCard
              title="動画② 2025/12/1〜2026/5/31 気候シミュレーション"
              description="開校期間である半年の時空間データを復元。日々移り変わる三鷹市の気候データと、太陽軌道（日の出・日の入りの光度・角度変化）を仮想的なライティング技術で高精細にシミュレート。"
              youtubeUrl="https://www.youtube.com/watch?v=dRO0mCvF_Uw"
              tags={["気候再現", "太陽軌道", "時空間シミュレーション"]}
              duration="2:28"
              dateRange="2025/12/01 - 2026/05/31"
              onPlayClick={() =>
                handlePlayVideo(
                  "https://www.youtube.com/watch?v=dRO0mCvF_Uw",
                  "動画② 2025/12/1〜2026/5/31 気候シミュレーション",
                  "2025年12月1日（開校式）から2026年5月31日（修了式）までの三鷹周辺の気候変動や太陽方位をシミュレートした映像です。天候状態の再現とともに、緯度経度から算出した季節ごとの日の出・日の入りの日射の美しさを表現しています。"
                )
              }
            />
          </div>

        </section>

        {/* テクノロジースタック・セクション */}
        <section className="space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-wider text-white">TECHNOLOGY STACK</h2>
            <div className="w-12 h-1 bg-neutral-700 mx-auto" />
            <p className="text-sm font-light text-neutral-400">
              このプロジェクトを実現するために使用された主なシステム設計とモデリング技術です。
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6 rounded-xl border border-neutral-800/40 bg-neutral-950/20 backdrop-blur-sm space-y-2">
              <span className="text-xs font-mono text-neutral-500 block">01 / GEOMETRIC</span>
              <span className="text-base font-bold text-white block">国土交通省都市データ</span>
              <span className="text-xs font-light text-neutral-400 block">都市計画図・建物標高</span>
            </div>
            <div className="p-6 rounded-xl border border-neutral-800/40 bg-neutral-950/20 backdrop-blur-sm space-y-2">
              <span className="text-xs font-mono text-neutral-500 block">02 / VISUALS</span>
              <span className="text-base font-bold text-white block">Blender 3D</span>
              <span className="text-xs font-light text-neutral-400 block">高精細モデリング・光彩</span>
            </div>
            <div className="p-6 rounded-xl border border-neutral-800/40 bg-neutral-950/20 backdrop-blur-sm space-y-2">
              <span className="text-xs font-mono text-neutral-500 block">03 / CODE</span>
              <span className="text-base font-bold text-white block">python <br /><br />実現できなかったけど↓<br />Next.js &amp; TS</span>
              <span className="text-xs font-light text-neutral-400 block">このページはNext.js</span>
            </div>
            <div className="p-6 rounded-xl border border-neutral-800/40 bg-neutral-950/20 backdrop-blur-sm space-y-2">
              <span className="text-xs font-mono text-neutral-500 block">04 / ALGORITHM</span>
              <span className="text-base font-bold text-white block">Astro Physics</span>
              <span className="text-xs font-light text-neutral-400 block">太陽軌道・角度アルゴリズム</span>
            </div>
          </div>
        </section>

      </main>

      {/* フッター */}
      <footer className="relative z-10 w-full border-t border-neutral-800/40 bg-neutral-950/50 backdrop-blur-md py-12 text-center text-xs font-mono text-neutral-500">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p>GRADUATION EXHIBITION WEB APP — DEVELOPED WITH NEXT.JS &amp; TAILWIND CSS</p>
          <p>&copy; 2026 MITAKA 3D &amp; CLIMATE RECONSTRUCTION PROJECT. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {/* シネマティック再生モーダル */}
      {selectedVideo && (
        <MovieTheaterModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          videoSrc={selectedVideo.src}
          title={selectedVideo.title}
          description={selectedVideo.description}
        />
      )}
    </div>
  );
}
