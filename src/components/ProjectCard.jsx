import React from 'react';

// 制图箭头
const ArrowIcon = () => (
  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300 text-slate-400 group-hover:text-[#c8102e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

// 四角裁切标
const CornerMarks = () => (
  <>
    <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-slate-400/30 group-hover:border-[#c8102e]/70 transition-colors duration-300" />
    <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-slate-400/30 group-hover:border-[#c8102e]/70 transition-colors duration-300" />
    <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-slate-400/30 group-hover:border-[#c8102e]/70 transition-colors duration-300" />
    <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-slate-400/30 group-hover:border-[#c8102e]/70 transition-colors duration-300" />
  </>
);

/**
 * 作品卡：直接放真实图版，不再用渐变 + SVG 假装有图。
 * featured = 首件作品，占两列、并排两张图版。
 */
export default function ProjectCard({ project, onClick, featured = false }) {
  const plates = project.plates || [];
  const shown = featured ? plates.slice(0, 2) : plates.slice(0, 1);

  return (
    <article
      onClick={onClick}
      className={`group relative flex flex-col cursor-pointer bg-[#f7f6f3] border border-slate-300 hover:border-[#c8102e]/60 transition-colors duration-300 ${featured ? 'md:col-span-2' : ''}`}
    >
      <CornerMarks />

      {/* 顶部：分类 / 编号 */}
      <div className="flex items-center justify-between px-5 pt-4 pb-3">
        <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-slate-600">
          <span className="w-1.5 h-1.5 bg-[#c8102e]" />
          {project.category}
        </span>
        <span className="font-mono text-[11px] tracking-[0.1em] text-slate-400">
          DWG_{project.id} · {plates.length} 图版
        </span>
      </div>

      {/* 图版区：整张图版完整可见，不做裁切；点开看大图 */}
      <div
        className={`relative mx-4 bg-white border border-slate-200 overflow-hidden ${
          featured ? 'grid grid-cols-1 md:grid-cols-2 gap-px' : ''
        }`}
      >
        {shown.map((p, i) => (
          <div
            key={p.image}
            className={`relative bg-white ${featured ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}
          >
            <img
              src={`/projects/${p.image}`}
              alt={`${project.title} — ${p.label}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain p-2 transition-transform duration-700 group-hover:scale-[1.015]"
            />
            <span className="absolute top-2 left-2 font-mono text-[10px] tracking-[0.14em] text-slate-500 bg-white/85 border border-slate-200 px-1.5 py-0.5">
              {p.code}
            </span>
            {featured && (
              <span className="absolute bottom-2 left-2 font-mono text-[10px] tracking-[0.1em] uppercase text-slate-500 bg-white/85 border border-slate-200 px-1.5 py-0.5">
                {p.label.split(' / ')[0]}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* 信息区 */}
      <div className="px-5 pt-5 pb-5 flex-1 flex flex-col">
        <h3 className="font-sans font-black text-[19px] sm:text-[21px] tracking-tight text-slate-900 leading-tight">
          {project.title}
        </h3>
        <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase mt-1.5">
          {project.subtitle}
        </p>
        <p className="mt-3 text-[13.5px] leading-[1.75] text-slate-600 font-light line-clamp-3">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.08em] text-slate-400">
          <span>{project.year}</span>
          <span className="w-px h-3 bg-slate-300" />
          <span>{project.site}</span>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-slate-500 group-hover:text-[#c8102e] transition-colors duration-300">
            {project.role}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase text-slate-500 group-hover:text-[#c8102e] transition-colors duration-300">
            查看图版 <ArrowIcon />
          </span>
        </div>
      </div>
    </article>
  );
}
