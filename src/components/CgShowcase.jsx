import { useState, useMemo } from 'react';
import CgCard from './CgCard';
import CgModal from './CgModal';
import { cgProjects, cgCategories } from '../data/cgProjects';

export default function CgShowcase() {
  const [filter, setFilter] = useState('ALL');
  const [activeIdx, setActiveIdx] = useState(null);

  const list = useMemo(
    () => (filter === 'ALL' ? cgProjects : cgProjects.filter((p) => p.kind === filter)),
    [filter]
  );

  const motionCount = cgProjects.filter((p) => p.video).length;

  return (
    <section id="motion" className="cv-auto relative z-[52] py-20 sm:py-24 bg-[#0b0b0c] overflow-hidden">
      {/* 蓝图网格底纹 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* 顶部测绘红线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c8102e]/70 to-transparent" />
      {/* 四角定位标 */}
      <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/15 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-white/15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* 板块头部 */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-[#c8102e] animate-pulse" />
              <span className="font-mono text-[12px] tracking-[0.25em] text-white/35 uppercase">
                RENDER LOG // BLENDER / NPR / CG
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl tracking-tight uppercase text-white leading-none">
              01 MOTION /{' '}
              <span className="font-serif italic font-light lowercase text-[#c8102e]">
                影像实验室
              </span>
            </h2>
            <div className="w-16 h-[1px] bg-[#c8102e] mt-5" />
            <p className="mt-4 max-w-xl font-mono text-[12px] tracking-[0.18em] uppercase text-white/30">
              MOTION &amp; STILLS / 从空间到影像：建模 · 材质 · 灯光 · 渲染
            </p>
          </div>

          {/* 数据铭牌 */}
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <p className="font-sans font-black text-2xl text-white leading-none">
                {String(cgProjects.length).padStart(2, '0')}
              </p>
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/30 mt-1.5 uppercase">
                WORKS / 影像
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="text-right">
              <p className="font-sans font-black text-2xl text-white leading-none">
                {String(motionCount).padStart(2, '0')}
              </p>
              <p className="font-mono text-[11px] tracking-[0.2em] text-white/30 mt-1.5 uppercase">
                MOTION / 动态
              </p>
            </div>
          </div>
        </div>

        {/* 筛选 */}
        <div className="flex flex-wrap items-center gap-3 mb-10 font-mono text-[12px] tracking-[0.15em]">
          {cgCategories.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  setFilter(cat.key);
                  setActiveIdx(null);
                }}
                className={`px-4 py-2 border transition-all duration-300 cursor-pointer ${
                  active
                    ? 'bg-[#c8102e] border-[#c8102e] text-white font-bold'
                    : 'border-white/15 text-white/45 hover:text-white hover:border-white/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 作品网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((project, i) => (
            <CgCard
              key={project.id}
              project={project}
              onClick={() => setActiveIdx(i)}
            />
          ))}

          {/* 奇数时补一个「档案继续」位，避免最后一行空半格 */}
          {list.length % 2 === 1 && (
            <a
              href="#contact"
              className="group relative flex flex-col justify-between p-8 border border-white/10 hover:border-[#c8102e]/45 transition-colors duration-300 min-h-[260px] overflow-hidden"
            >
              {/* 45° 剖面线底纹，暗示这是一张预留图框 */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 12px)',
                }}
              />
              <span className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-white/15 group-hover:border-[#c8102e]/60 transition-colors" />
              <span className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-white/15 group-hover:border-[#c8102e]/60 transition-colors" />

              <div className="relative flex items-center justify-between font-mono text-[11.5px] tracking-[0.2em] text-white/25 uppercase">
                <span>NO.{String(list.length + 1).padStart(3, '0')} / RESERVED</span>
                <span>CASE FILE OPEN</span>
              </div>

              <div className="relative">
                <p className="font-serif italic font-light text-2xl text-white/30 group-hover:text-white/60 transition-colors duration-300">
                  Archive continues…
                </p>
                <p className="mt-3 font-mono text-[12px] tracking-[0.18em] text-white/25 uppercase leading-relaxed">
                  更多实验持续归档 / 场景 · 角色 · 产品 · 特效
                </p>
              </div>

              <div className="relative flex items-center gap-2 font-mono text-[11.5px] tracking-[0.2em] uppercase text-white/25 group-hover:text-[#c8102e] transition-colors duration-300">
                <span>CONTACT / 有想法直接聊</span>
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          )}
        </div>

        {/* 底部注释 */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-[11.5px] tracking-[0.18em] text-white/25 uppercase">
            * 画面主体由 Blender 制作 · 部分动态镜头经 AI 补间生成 · 悬停即播 720p 无声循环
          </p>
          <p className="font-mono text-[11.5px] tracking-[0.18em] text-white/25 uppercase">
            SOURCE: /public/cg
          </p>
        </div>
      </div>

      {/* 详情弹窗 */}
      {activeIdx !== null && list[activeIdx] && (
        <CgModal
          key={list[activeIdx].id}
          project={list[activeIdx]}
          index={activeIdx}
          total={list.length}
          hasPrev={activeIdx > 0}
          hasNext={activeIdx < list.length - 1}
          onPrev={() => setActiveIdx((i) => Math.max(0, i - 1))}
          onNext={() => setActiveIdx((i) => Math.min(list.length - 1, i + 1))}
          onClose={() => setActiveIdx(null)}
        />
      )}
    </section>
  );
}
