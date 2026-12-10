import React from 'react';

const ArrowUpIcon = () => (
  <svg className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const links = [
    { label: '空间设计', href: '#projects' },
    { label: 'Blender 影像', href: '#motion' },
    { label: '履历档案', href: '#about' },
    { label: '虚拟形象', href: '#avatar' },
    { label: '联络', href: '#contact' },
  ];

  return (
    <footer className="py-12 border-t border-slate-200 bg-[#f7f6f3] text-slate-500 relative z-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* 左：身份 */}
          <div className="md:col-span-5">
            <p className="font-sans font-black text-[15px] tracking-tight text-slate-900">
              崔金林 / CUI JIN-LIN
            </p>
            <p className="mt-2 text-[12.5px] leading-[1.8] text-slate-500 font-light max-w-xs">
              环境设计本科 · Blender 风格化影像与三渲二。
              陕西理工大学艺术学院 环设 2201。
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.08em]">
              <a href="mailto:a_cuijinlin@163.com" className="text-slate-600 hover:text-[#c8102e] transition-colors">
                a_cuijinlin@163.com
              </a>
              <a href="tel:+8618800653441" className="text-slate-600 hover:text-[#c8102e] transition-colors">
                +86 188 0065 3441
              </a>
            </div>
          </div>

          {/* 中：站点地图 */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-slate-400 mb-3">
              INDEX / 站点索引
            </p>
            <ul className="grid grid-cols-2 gap-y-2 font-mono text-[11px] tracking-[0.06em]">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-600 hover:text-[#c8102e] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener"
                  className="text-slate-600 hover:text-[#c8102e] transition-colors"
                >
                  简历 PDF ↗
                </a>
              </li>
            </ul>
          </div>

          {/* 右：回到顶部 */}
          <div className="md:col-span-3 md:text-right">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-slate-400 mb-3">
              SHEET AR-00
            </p>
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 px-3 py-2 border border-slate-300 bg-white hover:border-slate-500 font-mono text-[11px] tracking-[0.1em] text-slate-600 transition-colors cursor-pointer"
              title="BACK TO TOP / 回到顶部"
            >
              回到顶部 <ArrowUpIcon />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-slate-400">
            © {new Date().getFullYear()} CUI JIN-LIN · 作品与影像版权归作者所有
          </p>
          <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-slate-300">
            图版均为本人交付稿 · 同人作品不用于商业用途
          </p>
        </div>
      </div>
    </footer>
  );
}
