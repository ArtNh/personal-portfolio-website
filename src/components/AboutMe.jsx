import { profile, stats, skills, timeline, courses, statement } from '../data/archive';

// 时间轴节点的类型色
const typeStyle = {
  PROJECT: 'text-[#0ea5e9] border-[#0ea5e9]/30',
  PRACTICE: 'text-slate-500 border-slate-300',
  AWARD: 'text-[#c8102e] border-[#c8102e]/30',
  EDU: 'text-slate-400 border-slate-300',
};

function DotMark() {
  return (
    <span className="absolute -left-[4.5px] top-[6px] w-[9px] h-[9px] bg-white border border-slate-400 group-hover:border-[#c8102e] group-hover:bg-[#c8102e] transition-colors duration-300 z-10" />
  );
}

export default function AboutMe() {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* 板块标题 */}
        <div className="text-center mb-14">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight uppercase">
            00 ARCHIVE /{' '}
            <span className="font-serif italic font-light lowercase whitespace-nowrap">履历与设计档案</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#c8102e] mx-auto mt-4" />
          <p className="mt-4 max-w-xl mx-auto font-mono text-[9px] tracking-[0.18em] uppercase opacity-60">
            PERSONAL DATA SHEET / 一条主线，两套表达
          </p>
        </div>

        {/* ============ 档案头（仿图纸标题栏） ============ */}
        <div className="max-w-6xl mx-auto border border-slate-300 bg-white/60 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-6 py-5 border-b border-slate-200">
            <div>
              <p className="font-mono text-[8px] tracking-[0.25em] text-slate-400 uppercase mb-2">
                ARCHIVE HOLDER / 档案持有人
              </p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="font-sans font-black text-2xl tracking-tight text-slate-900">
                  {profile.name}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                  {profile.nameEn}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <div className="text-right">
                <p className="font-mono text-[7px] tracking-[0.2em] text-slate-400 uppercase">No.</p>
                <p className="font-mono text-[11px] font-bold text-slate-700 tracking-wider">
                  {profile.archiveNo}
                </p>
              </div>
              <div className="w-[1px] h-8 bg-slate-200" />
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c8102e] animate-pulse" />
                <span className="font-mono text-[9px] tracking-[0.15em] text-[#c8102e] uppercase">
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
                <p className="font-mono text-[7px] tracking-[0.18em] text-slate-400 uppercase mb-1">
                  {c.k}
                </p>
                <p className="text-[11px] font-medium text-slate-700 leading-snug">{c.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============ 四格计量 ============ */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 border border-slate-300 divide-x divide-y lg:divide-y-0 divide-slate-200 mb-12">
          {stats.map((s) => (
            <div key={s.unit} className="group px-5 py-5 bg-white/40 hover:bg-white transition-colors duration-300">
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-black text-3xl text-[#c8102e] leading-none tabular-nums">
                  {s.value}
                </span>
                <span className="font-mono text-[9px] tracking-[0.15em] text-slate-400 uppercase">
                  {s.unit}
                </span>
              </div>
              <p className="mt-3 text-[11px] font-bold text-slate-800">{s.label}</p>
              <p className="text-[10px] font-light text-slate-400 mt-0.5">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* ============ 主体：左窄 右宽 ============ */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 左：能力 + 课程 + 联络 */}
          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-20">
            <div>
              <h3 className="font-mono text-[9px] font-bold tracking-[0.2em] text-slate-900 uppercase pb-3 border-b border-slate-300 flex items-center justify-between">
                <span>CAPABILITY / 能力矩阵</span>
                <span className="text-slate-300 font-normal">04 GROUPS</span>
              </h3>

              <div className="mt-5 space-y-5">
                {skills.map((g) => (
                  <div key={g.group}>
                    <p className="font-mono text-[8px] tracking-[0.16em] text-[#c8102e] uppercase mb-2 flex items-center gap-1.5">
                      <span className="w-2 h-[1px] bg-[#c8102e]/60" />
                      {g.group}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((it) => (
                        <span
                          key={it}
                          className="px-2 py-1 border border-slate-200 bg-white text-[10px] text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-colors duration-200 cursor-default"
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
              <h3 className="font-mono text-[9px] font-bold tracking-[0.2em] text-slate-900 uppercase pb-3 border-b border-slate-300">
                CORE CURRICULUM / 核心课程
              </h3>
              <p className="mt-4 text-[11px] leading-[1.9] text-slate-500 font-light">
                {courses.map((c, i) => (
                  <span key={c}>
                    {c}
                    {i < courses.length - 1 && <span className="text-slate-300 mx-1">/</span>}
                  </span>
                ))}
              </p>
            </div>

            <div className="border border-slate-200 bg-slate-50/60 px-4 py-4">
              <p className="font-mono text-[7px] tracking-[0.18em] text-slate-400 uppercase mb-3">
                CONTACT / 联络
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="block font-mono text-[11px] text-slate-700 hover:text-[#c8102e] transition-colors truncate"
              >
                {profile.email}
              </a>
              <p className="font-mono text-[11px] text-slate-500 mt-1.5">{profile.phone}</p>
            </div>
            </div>
          </aside>

          {/* 右：陈述 + 时间轴 */}
          <div className="lg:col-span-8">
            {/* 陈述 */}
            <div className="relative pl-6 border-l-2 border-[#c8102e]/70 mb-12">
              <span className="absolute -left-[5px] top-0 w-2 h-2 bg-[#c8102e]" />
              <p className="font-mono text-[8px] tracking-[0.2em] text-[#c8102e] uppercase mb-3">
                STATEMENT / 工作方法
              </p>
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-slate-900 mb-4">
                {statement.lead}
              </p>
              <div className="space-y-3">
                {statement.paras.map((p, i) => (
                  <p key={i} className="text-[12px] leading-[1.9] font-light text-slate-600">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* 时间轴 */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-300 mb-0">
                <h3 className="font-mono text-[9px] font-bold tracking-[0.2em] text-slate-900 uppercase">
                  TIMELINE / 时间轴
                </h3>
                <span className="font-mono text-[8px] tracking-[0.15em] text-slate-400 uppercase">
                  2022 → 2026
                </span>
              </div>

              <div className="relative border-l border-slate-200 ml-[3px] pl-7">
                {timeline.map((item, idx) => (
                  <div
                    key={`${item.date}-${item.title}`}
                    className={`group relative py-5 ${idx !== timeline.length - 1 ? 'border-b border-dashed border-slate-200' : ''}`}
                  >
                    <DotMark />

                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-slate-500 tabular-nums">
                            {item.date}
                          </span>
                          <span
                            className={`font-mono text-[7px] tracking-[0.15em] uppercase px-1.5 py-[1px] border ${typeStyle[item.type]}`}
                          >
                            {item.type}
                          </span>
                        </div>

                        <h4 className="text-[13px] font-bold text-slate-900 leading-snug group-hover:text-[#c8102e] transition-colors duration-300">
                          {item.title}
                        </h4>
                        <p className="font-mono text-[8px] tracking-[0.12em] text-slate-400 uppercase mt-1">
                          {item.org}
                        </p>

                        {item.points && (
                          <ul className="mt-2.5 space-y-1.5">
                            {item.points.map((pt, i) => (
                              <li key={i} className="text-[11px] leading-relaxed font-light text-slate-500 flex gap-2">
                                <span className="text-slate-300 shrink-0">—</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.href && (
                          <a
                            href={item.href}
                            className="inline-flex items-center gap-1 mt-2.5 font-mono text-[8px] tracking-[0.15em] uppercase text-slate-400 hover:text-[#c8102e] transition-colors"
                          >
                            {item.linkText}
                            <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </a>
                        )}
                      </div>

                      <span className="font-mono text-[8px] text-slate-300 tabular-nums shrink-0 pt-1">
                        {String(timeline.length - idx).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 页脚标注 */}
        <div className="max-w-6xl mx-auto mt-10 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[7px] tracking-[0.2em] text-slate-400 uppercase">
            SHEET AR-00 / ARCHIVE LAST UPDATED 2026.12
          </p>
          <p className="font-mono text-[7px] tracking-[0.2em] text-slate-400 uppercase">
            ALL DATA VERIFIABLE ON THIS SITE
          </p>
        </div>
      </div>
    </section>
  );
}
