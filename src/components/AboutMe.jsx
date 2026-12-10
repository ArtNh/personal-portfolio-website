import { useState } from 'react';
import { profile, stats, skills, register, courses, statement } from '../data/archive';

// 登记表条目类型色
const typeStyle = {
  CLIENT: 'text-[#c8102e] border-[#c8102e]/40',
  PROJECT: 'text-[#0ea5e9] border-[#0ea5e9]/40',
  PRACTICE: 'text-slate-500 border-slate-300',
  AWARD: 'text-[#c8102e] border-[#c8102e]/30',
  EDU: 'text-slate-400 border-slate-300',
};

function Chevron({ open }) {
  return (
    <svg
      className={`w-3 h-3 text-slate-300 group-hover:text-[#c8102e] transition-all duration-300 ${open ? 'rotate-90' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export default function AboutMe() {
  const [openIdx, setOpenIdx] = useState(-1);

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* 板块标题 */}
        <div className="text-center mb-14">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight uppercase">
            03 ARCHIVE /{' '}
            <span className="font-serif italic font-light lowercase whitespace-nowrap">履历与设计档案</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#c8102e] mx-auto mt-4" />
          <p className="mt-4 max-w-xl mx-auto font-mono text-[12px] tracking-[0.18em] uppercase opacity-60">
            PERSONAL DATA SHEET / 一条主线，两套表达
          </p>
        </div>

        {/* ============ 档案头（仿图纸标题栏） ============ */}
        <div className="max-w-6xl mx-auto border border-slate-300 bg-white/60 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-6 py-5 border-b border-slate-200">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.25em] text-slate-400 uppercase mb-2">
                ARCHIVE HOLDER / 档案持有人
              </p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="font-sans font-black text-2xl tracking-tight text-slate-900">
                  {profile.name}
                </h3>
                <span className="font-mono text-[12.5px] tracking-[0.2em] text-slate-400 uppercase">
                  {profile.nameEn}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <div className="text-right">
                <p className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">No.</p>
                <p className="font-mono text-[13px] font-bold text-slate-700 tracking-wider">
                  {profile.archiveNo}
                </p>
              </div>
              <div className="w-[1px] h-8 bg-slate-200" />
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c8102e] animate-pulse" />
                <span className="font-mono text-[12px] tracking-[0.15em] text-[#c8102e] uppercase">
                  {profile.status}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-200">
            {[
              { k: 'PROGRAM / 专业', v: profile.program },
              { k: 'SCHOOL / 院校', v: profile.school },
              { k: 'PERIOD / 起止', v: profile.period },
              { k: 'BASE / 驻地', v: profile.location },
            ].map((c) => (
              <div key={c.k} className="px-5 py-3.5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase mb-1">
                  {c.k}
                </p>
                <p className="text-[13px] font-medium text-slate-700 leading-snug">{c.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============ 计量条 ============ */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 border border-slate-300 divide-x divide-y md:divide-y-0 divide-slate-200 mb-12">
          {stats.map((s, idx) => (
            <div
              key={s.unit}
              className={`group px-4 py-5 bg-white/40 hover:bg-white transition-colors duration-300 ${
                idx === stats.length - 1 && stats.length % 2 === 1 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-black text-3xl text-[#c8102e] leading-none tabular-nums">
                  {s.value}
                </span>
                <span className="font-mono text-[12px] tracking-[0.12em] text-slate-400 uppercase">
                  {s.unit}
                </span>
              </div>
              <p className="mt-3 text-[13px] font-bold text-slate-800">{s.label}</p>
              <p className="text-[12.5px] font-light text-slate-400 mt-0.5 leading-snug">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* ============ 主体：左窄 右宽 ============ */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 左：能力 + 课程 + 联络 */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-20">
              <div>
                <h3 className="font-mono text-[12px] font-bold tracking-[0.2em] text-slate-900 uppercase pb-3 border-b border-slate-300 flex items-center justify-between">
                  <span>CAPABILITY / 能力矩阵</span>
                  <span className="text-slate-300 font-normal">
                    {String(skills.length).padStart(2, '0')} GROUPS
                  </span>
                </h3>

                <div className="mt-5 space-y-5">
                  {skills.map((g) => (
                    <div key={g.group}>
                      <p className="font-mono text-[11.5px] tracking-[0.16em] text-[#c8102e] uppercase mb-2 flex items-center gap-1.5">
                        <span className="w-2 h-[1px] bg-[#c8102e]/60" />
                        {g.group}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {g.items.map((it) => (
                          <span
                            key={it}
                            className="px-2 py-1 border border-slate-200 bg-white text-[12.5px] text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-colors duration-200 cursor-default"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[12px] font-bold tracking-[0.2em] text-slate-900 uppercase pb-3 border-b border-slate-300">
                  CORE CURRICULUM / 核心课程
                </h3>
                <p className="mt-4 text-[13px] leading-[1.9] text-slate-500 font-light">
                  {courses.map((c, i) => (
                    <span key={c}>
                      {c}
                      {i < courses.length - 1 && <span className="text-slate-300 mx-1">/</span>}
                    </span>
                  ))}
                </p>
              </div>

              <div className="border border-slate-200 bg-slate-50/60 px-4 py-4">
                <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase mb-3">
                  CONTACT / 联络
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="block font-mono text-[13px] text-slate-700 hover:text-[#c8102e] transition-colors truncate"
                >
                  {profile.email}
                </a>
                <p className="font-mono text-[13px] text-slate-500 mt-1.5">{profile.phone}</p>
              </div>
            </div>
          </aside>

          {/* 右：陈述 + 登记表 */}
          <div className="lg:col-span-8">
            {/* 陈述 */}
            <div className="relative pl-6 border-l-2 border-[#c8102e]/70 mb-10">
              <span className="absolute -left-[5px] top-0 w-2 h-2 bg-[#c8102e]" />
              <p className="font-mono text-[11.5px] tracking-[0.2em] text-[#c8102e] uppercase mb-3">
                STATEMENT / 工作方法
              </p>
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-slate-900 mb-4">
                {statement.lead}
              </p>
              <div className="space-y-3">
                {statement.paras.map((p, i) => (
                  <p key={i} className="text-[13.5px] leading-[1.9] font-light text-slate-600">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* 登记表 */}
            <div>
              <div className="flex items-center justify-between pb-3">
                <h3 className="font-mono text-[12px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                  REGISTER / 履历登记
                </h3>
                <span className="font-mono text-[11.5px] tracking-[0.15em] text-slate-400 uppercase">
                  2022 → 2026 · 点击展开
                </span>
              </div>

              <div className="border border-slate-300 bg-white/50">
                {/* 表头（桌面端） */}
                <div className="hidden md:grid grid-cols-[76px_74px_1fr_16px] gap-3 px-4 py-2 border-b border-slate-300 bg-slate-50">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">DATE</span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">TYPE</span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">ENTRY</span>
                  <span />
                </div>

                {register.map((item, i) => {
                  const hasDetail = (item.points && item.points.length > 0) || item.href;
                  const open = openIdx === i;

                  return (
                    <div
                      key={`${item.date}-${item.title}`}
                      className={`border-b border-slate-200 last:border-b-0 ${open ? 'bg-white' : 'hover:bg-white/70'} transition-colors duration-200`}
                    >
                      <button
                        type="button"
                        onClick={() => hasDetail && setOpenIdx(open ? -1 : i)}
                        className={`w-full text-left px-4 py-3 group ${hasDetail ? 'cursor-pointer' : 'cursor-default'}`}
                      >
                        <div className="flex items-start gap-3 md:grid md:grid-cols-[76px_74px_1fr_16px] md:items-center md:gap-x-3">
                          {/* 日期 */}
                          <span className="font-mono text-[12.5px] font-bold text-slate-500 tabular-nums tracking-wide shrink-0 pt-[2px] md:pt-0">
                            {item.date}
                          </span>

                          {/* 类型（桌面） */}
                          <span
                            className={`hidden md:inline-block font-mono text-[11px] tracking-[0.14em] uppercase px-1.5 py-[1px] border w-fit ${typeStyle[item.type]}`}
                          >
                            {item.type}
                          </span>

                          {/* 条目 */}
                          <div className="min-w-0 flex-1 flex flex-col md:flex-row md:items-baseline md:gap-2">
                            <span className="md:hidden font-mono text-[11px] tracking-[0.14em] uppercase text-slate-300 mb-0.5">
                              {item.type}
                            </span>
                            <span className="text-[12.5px] font-bold text-slate-900 group-hover:text-[#c8102e] transition-colors duration-200">
                              {item.title}
                            </span>
                            <span className="font-mono text-[11.5px] tracking-[0.1em] text-slate-400 uppercase mt-0.5 md:mt-0 md:truncate">
                              {item.org}
                            </span>
                          </div>

                          {/* 展开箭头 */}
                          <span className="shrink-0 pt-[2px] md:pt-0">
                            {hasDetail ? <Chevron open={open} /> : null}
                          </span>
                        </div>
                      </button>

                      {/* 展开详情 */}
                      {open && hasDetail && (
                        <div className="px-4 pb-4 md:pl-[166px]">
                          {item.points && (
                            <ul className="space-y-1.5">
                              {item.points.map((pt, k) => (
                                <li key={k} className="text-[13px] leading-relaxed font-light text-slate-500 flex gap-2">
                                  <span className="text-slate-300 shrink-0">—</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {item.href && (
                            <a
                              href={item.href}
                              className="inline-flex items-center gap-1 mt-2.5 font-mono text-[11.5px] tracking-[0.15em] uppercase text-slate-400 hover:text-[#c8102e] transition-colors"
                            >
                              {item.linkText}
                              <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                              </svg>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 页脚标注 */}
        <div className="max-w-6xl mx-auto mt-10 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
            SHEET AR-00 / ARCHIVE LAST UPDATED 2026.12
          </p>
          <p className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
            ALL DATA VERIFIABLE ON THIS SITE
          </p>
        </div>
      </div>
    </section>
  );
}
