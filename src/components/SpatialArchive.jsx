import { useMemo, useState } from 'react';
import ProjectModal from './ProjectModal';
import { spatialProjects } from '../data/projects';

/**
 * 空间设计档案：不做 5 张大卡，而是「左侧索引 + 右侧大图」。
 * 大图按图片真实比例完整显示（object-contain），任何层级都不裁切。
 */
export default function SpatialArchive() {
  const [active, setActive] = useState(0);
  const [plateIdx, setPlateIdx] = useState(0);
  const [openId, setOpenId] = useState(null);

  const project = spatialProjects[active] || spatialProjects[0];
  const plates = project.plates || [];
  const plate = plates[Math.min(plateIdx, plates.length - 1)] || {};
  const totalPlates = useMemo(
    () => spatialProjects.reduce((n, p) => n + p.plates.length, 0),
    []
  );
  const opened = spatialProjects.find((p) => p.id === openId) || null;

  const pick = (i) => {
    setActive(i);
    setPlateIdx(0);
  };

  return (
    <section id="projects" className="cv-auto py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* 头部 */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-[#c8102e]" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-400">
                SPATIAL BACKDROP / 空间底子
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-[36px] tracking-tight uppercase text-slate-900 leading-none">
              02 ARCHIVE /{' '}
              <span className="font-serif italic font-light lowercase text-[#c8102e]">空间档案</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.8] text-slate-500 font-light">
              环境设计的底子在这里，但它是背景，不是主场：5 个项目、{totalPlates} 张交付图版。
              左侧选项目，右侧看完整图版 —— 图不裁切，点了才放大。
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <p className="font-sans font-black text-[28px] leading-none text-slate-900">
                {String(spatialProjects.length).padStart(2, '0')}
              </p>
              <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 mt-1.5 uppercase">
                PROJECTS
              </p>
            </div>
            <div className="w-px h-9 bg-slate-300" />
            <div className="text-right">
              <p className="font-sans font-black text-[28px] leading-none text-slate-900">
                {String(totalPlates).padStart(2, '0')}
              </p>
              <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 mt-1.5 uppercase">
                PLATES
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 索引 */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {spatialProjects.map((p, i) => {
                const on = i === active;
                return (
                  <button
                    key={p.id}
                    onClick={() => pick(i)}
                    className={`group relative text-left border transition-colors duration-200 shrink-0 w-[240px] lg:w-auto px-4 py-3 cursor-pointer ${
                      on
                        ? 'bg-white border-slate-400'
                        : 'bg-[#f7f6f3] border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-0 h-full w-[2px] transition-colors ${
                        on ? 'bg-[#c8102e]' : 'bg-transparent'
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-slate-400">
                        DWG_{p.id}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.1em] text-slate-400">
                        {p.year} · {p.plates.length} 版
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-sans font-bold text-[14px] leading-snug ${
                        on ? 'text-[#c8102e]' : 'text-slate-800 group-hover:text-slate-900'
                      }`}
                    >
                      {p.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400 truncate">{p.category}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 hidden lg:block p-4 border border-slate-200 bg-white">
              <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase mb-2">
                说明 / NOTE
              </p>
              <p className="text-[12px] leading-[1.75] text-slate-500 font-light">
                这 5 个项目是课程与毕设作业，用来说明空间训练——诊断、推演、落到节点。
                真要找我干活，直接看上一节的影像。
              </p>
            </div>
          </div>

          {/* 大图 */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="border border-slate-300 bg-[#f2f1ed]">
              {/* 图版头 */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 bg-white">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#c8102e]">
                    {plate.code}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-slate-500 uppercase truncate">
                    {plate.label}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {plates.map((p, i) => (
                    <button
                      key={p.image}
                      onClick={() => setPlateIdx(i)}
                      className={`h-1.5 transition-all cursor-pointer ${
                        i === Math.min(plateIdx, plates.length - 1)
                          ? 'w-6 bg-[#c8102e]'
                          : 'w-3 bg-slate-300 hover:bg-slate-400'
                      }`}
                      title={p.label}
                    />
                  ))}
                  <button
                    onClick={() => setOpenId(project.id)}
                    className="ml-3 px-3 py-1 border border-slate-300 bg-white hover:border-[#c8102e] hover:text-[#c8102e] font-mono text-[10px] tracking-[0.1em] text-slate-600 transition-colors cursor-pointer"
                  >
                    放大 / 全部图版 ↗
                  </button>
                </div>
              </div>

              {/* 图：全宽显示，可纵向滚动看完整图版（不裁切、不压缩到看不清） */}
              <button
                onClick={() => setOpenId(project.id)}
                className="block w-full max-h-[72vh] overflow-y-auto overscroll-contain bg-[#e9e7e2] cursor-zoom-in"
                title="点击放大 / 查看全部图版"
              >
                <img
                  key={`${project.id}-${plate.image}`}
                  src={`/projects/${plate.image}`}
                  alt={`${project.title} — ${plate.label}`}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </button>
              <div className="flex items-center justify-between px-4 py-1.5 bg-[#e9e7e2] border-t border-slate-300/60">
                <span className="font-mono text-[10px] tracking-[0.1em] text-slate-500">
                  图版较长 · 在框内上下滚动看完整版面
                </span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-slate-500">
                  {project.title} / {plate.code}
                </span>
              </div>

              {/* 图注 */}
              <div className="px-4 py-4 bg-white border-t border-slate-200">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-sans font-black text-[16px] text-slate-900">
                    {project.title}
                    <span className="ml-2 font-mono text-[10px] font-normal tracking-[0.12em] text-slate-400 uppercase">
                      {project.subtitle}
                    </span>
                  </p>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-slate-400">
                    {project.role} · {project.site}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.75] text-slate-600 font-light">
                  {plate.caption}
                </p>
                {plate.points && (
                  <ul className="mt-2.5 grid sm:grid-cols-2 gap-x-5 gap-y-1.5">
                    {plate.points.map((pt, i) => (
                      <li key={i} className="flex gap-2 text-[12px] leading-relaxed text-slate-500 font-light">
                        <span className="font-mono text-[10px] text-[#c8102e] pt-[3px] shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {opened && <ProjectModal project={opened} onClose={() => setOpenId(null)} />}
    </section>
  );
}
