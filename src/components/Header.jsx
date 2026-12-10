import React, { useState } from 'react';

const MenuIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const DownIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />
  </svg>
);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // CG 在前，空间在后
  const navItems = [
    { name: 'WORK / 影像', href: '#motion' },
    { name: 'SPACE / 空间', href: '#projects' },
    { name: 'CV / 履历', href: '#about' },
    { name: 'AVATAR / 形象', href: '#avatar' },
    { name: 'CONTACT / 联络', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[55] transition-all duration-300 border-b bg-white/90 backdrop-blur-md border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <span className="font-mono font-bold text-[12px] tracking-[0.16em]">CUI JIN-LIN</span>
            <span className="hidden lg:inline font-mono text-[10px] tracking-[0.12em] text-slate-400">
              / BLENDER · NPR
            </span>
          </a>

          {/* 桌面导航 */}
          <div className="hidden md:flex items-center gap-5">
            <div className="flex gap-5">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="whitespace-nowrap font-mono text-[11px] tracking-[0.06em] text-slate-600 hover:text-[#c8102e] transition-colors relative group py-1"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#c8102e] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
            {/* 简历：常驻主入口 */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="whitespace-nowrap shrink-0 flex items-center gap-1.5 px-3 py-1.5 border border-[#c8102e] text-[#c8102e] hover:bg-[#c8102e] hover:text-white font-mono text-[11px] font-bold tracking-[0.1em] transition-colors"
            >
              简历 PDF
              <DownIcon />
            </a>
          </div>

          {/* 移动端 */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="px-2.5 py-1 border border-[#c8102e] text-[#c8102e] font-mono text-[10px] font-bold tracking-[0.08em]"
            >
              简历
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:text-[#c8102e] focus:outline-none cursor-pointer"
              aria-label="打开菜单"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* 移动菜单 */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 border-t transition-all bg-white/95 backdrop-blur-md border-slate-200">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 font-mono text-[12px] tracking-[0.06em] text-slate-700 hover:bg-slate-100 hover:text-[#c8102e] transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            onClick={() => setIsOpen(false)}
            className="mt-2 flex items-center justify-between px-3 py-2.5 bg-[#c8102e] text-white font-mono text-[12px] tracking-[0.06em]"
          >
            下载简历 / RESUME
            <DownIcon />
          </a>
        </div>
      )}
    </nav>
  );
}
