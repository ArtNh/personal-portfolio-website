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
    <section id="motion" className="relative z-[52] py-20 sm:py-24 bg-[#0b0b0c] overflow-hidden">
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
              <span className="font-mono text-[9px] tracking-[0.25em] text-white/35 uppercase">
                RENDER LOG // BLENDER / NPR / CG
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl tracking-tight uppercase text-white leading-none">
              02 MOTION /{' '}
              <span className="font-serif italic font-light lowercase text-[#c8102e]">
                影像实验室
              </span>
            </h2>
            <div className="w-16 h-[1px] bg-[#c8102e] mt-5" />
            <p className="mt-4 max-w-xl font-mono text-[9px] tracking-[0.18em] uppercase text-white/30">
              MOTION &amp; STILLS / 从空间到影像：建模 · 材质 · 灯光 · 渲染
            </p>
          </div>

          {/* 数据铭牌 */}
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <p className="font-sans font-black text-2xl text-white leading-none">
                {String(cgProjects.length).padStart(2, '0')}
              </p>
              <p className="font-mono text-[7px] tracking-[0.2em] text-white/30 mt-1.5 uppercase">
                WORKS / 影像
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="text-right">
              <p className="font-sans font-black text-2xl text-white leading-none">
                {String(motionCount).padStart(2, '0')}
              </p>
              <p className="font-mono text-[7px] tracking-[0.2em] text-white/30 mt-1.5 uppercase">
                MOTION / 动态
              </p>
            </div>
          </div>
        </div>

        {/* 筛选 */}
        <div className="flex flex-wrap items-center gap-3 mb-10 font-mono text-[9px] tracking-[0.15em]">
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
        </div>

        {/* 底部注释 */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-[8px] tracking-[0.18em] text-white/25 uppercase">
            * 全部影像为 Blender 自制 · 动态作品悬停即播，720p 无声循环
          </p>
          <p className="font-mono text-[8px] tracking-[0.18em] text-white/25 uppercase">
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
