import React, { useState, useMemo } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { spatialProjects, spatialCategories } from '../data/projects';

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const list = useMemo(
    () =>
      filter === 'ALL'
        ? spatialProjects
        : spatialProjects.filter((p) => p.filterKey === filter),
    [filter]
  );
  const selected = spatialProjects.find((p) => p.id === selectedId) || null;

  const plateCount = spatialProjects.reduce((n, p) => n + p.plates.length, 0);

  return (
    <section id="projects" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* 板块头部 */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-[#c8102e]" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-400">
                SELECTED WORKS / 空间设计
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-[38px] tracking-tight uppercase text-slate-900 leading-none">
              01 SCHEMES /{' '}
              <span className="font-serif italic font-light lowercase text-[#c8102e]">
                作品索引
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.8] text-slate-500 font-light">
              从场地诊断到施工节点。每件作品下面的图版都是真实交付稿，点开可以逐张看，
              文案只描述图版上看得见的东西。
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
                {String(plateCount).padStart(2, '0')}
              </p>
              <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 mt-1.5 uppercase">
                PLATES
              </p>
            </div>
          </div>
        </div>

        {/* 筛选 */}
        <div className="flex flex-wrap items-center gap-3 mb-8 font-mono text-[11px] tracking-[0.12em]">
          {spatialCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-4 py-2 border transition-all duration-300 cursor-pointer ${
                filter === cat.key
                  ? 'bg-slate-900 border-slate-900 text-white font-bold'
                  : 'border-slate-300 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 项目网格：首件占满两列 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={i === 0 && filter === 'ALL'}
              onClick={() => setSelectedId(project.id)}
            />
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelectedId(null)} />}
    </section>
  );
}
