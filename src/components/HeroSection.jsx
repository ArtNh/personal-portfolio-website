import React from 'react';
import { CornerMark } from './SvgIcons';

// 我真正能交付的四件事（按可接单的方向写，不写方法论）
const offer = [
  { code: 'SCENE', cn: '场景与氛围', desc: '场景搭建 · 体积光 · 材质分层' },
  { code: 'TOON', cn: '三渲二', desc: '描边 · 明暗分级 · 网点阴影' },
  { code: 'MOTION', cn: '镜头与产品', desc: '镜头调度 · 产品动画 · 循环片段' },
  { code: 'RIG', cn: '角色与绑定', desc: '模型修复 · 骨骼蒙皮 · VRM' },
];

export default function HeroSection() {
  const facts = [
    ['10', 'CG SHOTS', 'Blender 影像'],
    ['05', 'SPACE', '空间项目'],
    ['10', 'PLATES', '交付图版'],
    ['01', 'CLIENT', '商业委托'],
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-20 pb-10 overflow-hidden select-none"
    >
      <CornerMark position="top-left" />
      <CornerMark position="top-right" />
      <CornerMark position="bottom-left" />
      <CornerMark position="bottom-right" />

      {/* 边缘测绘标注（窄屏隐藏） */}
      <div className="hidden md:block absolute top-16 left-4 sm:left-10 font-mono text-[10px] tracking-[0.14em] leading-relaxed text-slate-400 bg-white/70 border border-slate-200 px-2 py-1 pointer-events-none">
        <span className="text-[#c8102e] mr-1">■</span>GRID REF SLU-2201 · 33.07°N 107.03°E
      </div>
      <div className="hidden md:block absolute top-16 right-4 sm:right-10 font-mono text-[10px] tracking-[0.14em] leading-relaxed text-slate-400 bg-white/70 border border-slate-200 px-2 py-1 text-right pointer-events-none">
        SCALE 1:250 @ A1 · DWG NO AR-00
      </div>

      {/* 主栅格 */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* 左：定位 */}
        <div className="lg:col-span-5 text-left">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">
              CUI JIN-LIN · HARD SURFACE / NPR
            </span>
          </div>

          <h1 className="leading-[1.04] tracking-tight text-slate-900">
            <span className="block font-sans font-black text-[40px] sm:text-[62px]">把空间</span>
            <span className="block font-sans font-black text-[40px] sm:text-[62px]">
              翻译成<span className="font-serif italic font-normal text-[#c8102e]">画面</span>。
            </span>
          </h1>

          <p className="mt-5 max-w-[30em] text-[14px] leading-[1.85] text-slate-600 font-light">
            三维建模师：Blender 硬表面与 NPR 风格化影像，Plasticity 做工业级 NURBS 建构。
            产品拆解、结构反推、规范资产交付都能独立走完；环境设计出身，先想清结构再落面。
          </p>

          {/* 状态 */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#c8102e]/30 bg-[#c8102e]/[0.04] font-mono text-[11px] tracking-[0.1em] text-[#c8102e]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-ping" />
              AVAILABLE · 可到岗 / 可接单
            </span>
            <span className="font-mono text-[11px] tracking-[0.1em] text-slate-400">
              苏州 · 可上海 / 杭州
            </span>
          </div>

          {/* 入口：作品 / 简历（主按钮）/ 空间档案 */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#motion"
              className="group px-6 py-3 bg-slate-900 hover:bg-[#c8102e] text-white font-mono text-[11px] font-bold tracking-[0.14em] transition-colors duration-300 flex items-center gap-2"
            >
              看作品 / WORKS
              <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="px-6 py-3 border-2 border-[#c8102e] bg-white text-[#c8102e] hover:bg-[#c8102e] hover:text-white font-mono text-[11px] font-bold tracking-[0.14em] transition-colors duration-300 flex items-center gap-2"
            >
              简历 / RESUME
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />
              </svg>
            </a>
            <a
              href="#projects"
              className="px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-500 hover:text-[#c8102e] transition-colors underline decoration-slate-300 underline-offset-4"
            >
              空间档案 ↗
            </a>
          </div>

          {/* 真实数字 */}
          <dl className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-y-4 border-t border-slate-200 pt-4 max-w-md">
            {facts.map(([n, en, cn]) => (
              <div key={en}>
                <dt className="font-sans font-black text-[22px] leading-none text-slate-900 tabular-nums">
                  {n}
                </dt>
                <dd className="mt-1.5 font-mono text-[10.5px] tracking-[0.1em] text-slate-400 uppercase leading-tight">
                  {en}
                  <span className="block text-[10px] tracking-normal normal-case text-slate-400">{cn}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 右：主图（球形空间站） */}
        <div className="lg:col-span-7 w-full">
          <figure className="relative border border-slate-300 bg-white p-2.5 shadow-[0_20px_60px_rgba(15,23,42,0.10)]">
            <div className="relative overflow-hidden bg-[#05070b]">
              <img
                src="/cg/orbital/cover.jpg"
                alt="球形空间站 — 球壳内壁的模块化舱体与半透明中央圆筒"
                width="1920"
                height="1080"
                className="w-full h-auto block"
                fetchpriority="high"
              />
              <span className="absolute top-2.5 left-2.5 font-mono text-[10px] tracking-[0.14em] text-white/80 bg-black/50 border border-white/20 px-2 py-1">
                PLATE_010
              </span>
              <span className="absolute top-2.5 right-2.5 font-mono text-[10px] tracking-[0.14em] text-white/80 bg-black/50 border border-white/20 px-2 py-1">
                10s LOOP
              </span>
              <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-white/50" />
              <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-white/50" />
            </div>

            <figcaption className="flex flex-wrap items-end justify-between gap-3 px-1.5 pt-3 pb-1">
              <div>
                <p className="font-sans font-black text-[17px] tracking-tight text-slate-900">
                  球形空间站
                  <span className="ml-2 font-mono text-[11px] font-normal tracking-[0.12em] text-slate-400">
                    ORBITAL SHELL · STRUCTURE STUDY
                  </span>
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-500 font-light">
                  视点贴着内壁，用透视本身交代尺度；中央半透明圆筒是唯一能看穿的地方
                </p>
              </div>
              <a
                href="#motion"
                className="shrink-0 font-mono text-[10px] tracking-[0.12em] uppercase text-slate-500 hover:text-[#c8102e] border-b border-slate-300 hover:border-[#c8102e] pb-0.5 transition-colors"
              >
                10 件影像 →
              </a>
            </figcaption>
          </figure>

          <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
            <span>BLENDER · CYCLES · HARD SURFACE</span>
            <span>首屏即作品</span>
          </div>
        </div>
      </div>

      {/* 可交付能力 */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full z-10 mt-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 bg-[#c8102e]" />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-slate-400">
            WHAT I DELIVER / 可承接
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {offer.map((o, i) => (
            <div
              key={o.code}
              className="group relative p-4 border border-slate-200 bg-white/70 hover:bg-white hover:border-slate-400 transition-colors duration-300"
            >
              <div className="absolute top-0 left-0 h-[2px] w-full bg-[#c8102e] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#c8102e] uppercase">
                  {o.code}
                </span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-slate-300">0{i + 1}</span>
              </div>
              <h3 className="font-sans font-extrabold text-[14px] text-slate-800">{o.cn}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500 font-light">{o.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
