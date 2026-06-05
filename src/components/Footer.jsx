import React from 'react';
import { MailIcon } from './SvgIcons';

// 手写回到顶部剪切箭头
const ArrowUpIcon = () => (
  <svg className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t transition-colors relative z-10 ${
'bg-slate-50 border-slate-200 text-slate-500'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* 左侧：版权 */}
          <div className="text-center sm:text-left">
            <p className="mono-label text-[9px] font-bold tracking-widest text-primary">
              © {new Date().getFullYear()} CUI JINLIN. ALL RIGHTS RESERVED.
            </p>
            <p className="text-[10px] mt-1.5 text-slate-400">
              陕西理工大学艺术学院 · 环境设计专业（环设2201班）崔金林个人专业作品集
            </p>
          </div>

          {/* 右侧：社交与返回顶部 */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:a_cuijinlin@163.com"
              className={`p-2 rounded-none border transition-all cursor-pointer ${
'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
              }`}
              title="发送邮件"
            >
              <MailIcon className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={scrollToTop}
              className={`p-2 rounded-none border transition-all cursor-pointer group ${
'border-slate-200 bg-white hover:border-slate-300 text-primary-hover'
              }`}
              title="BACK TO TOP / 回到顶部"
            >
              <ArrowUpIcon />
            </button>
          </div>
        </div>

        {/* 底部小标注 */}
        <div className={`mt-8 pt-8 border-t text-center text-[8px] font-mono tracking-widest uppercase opacity-40 ${
'border-slate-200 text-slate-400'
        }`}>
          BUILT BY ANTIGRAVITY CO-PILOT WITH REACT + TAILWIND CSS 4 + VITE (SWISS EDITION)
        </div>
      </div>
    </footer>
  );
}
