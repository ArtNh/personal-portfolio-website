import React, { useState } from 'react';

// 移除暗色模式切换图标（不再使用 darkMode）

const MenuIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'INDEX / 索 引', href: '#home' },
    { name: 'ARCHIVE / 履 历', href: '#about' },
    { name: 'PORTFOLIO / 作 品', href: '#projects' },
    { name: 'MOTION / 影 像', href: '#motion' },
    { name: 'AVATAR / 形 象', href: '#avatar' },
    { name: 'CONTACT / 联 络', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[55] transition-all duration-300 border-b bg-white/90 backdrop-blur-md border-border-light text-slate-900`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="mono-label font-bold text-xs tracking-widest bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CUI / SPATIAL DESIGN LAB
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="mono-label text-[10px] font-medium transition-all duration-300 hover:text-primary hover:tracking-widest relative group py-1"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Theme toggle removed */}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
            {/* Mobile theme toggle removed */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:text-primary focus:outline-none"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden px-4 pt-2 pb-4 space-y-1 border-t transition-all bg-light-bg/95 border-border-light`}>
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md mono-label text-[10px] hover:bg-primary/10 hover:text-primary transition-all"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
