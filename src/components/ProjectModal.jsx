import React, { useState, useEffect, useRef } from 'react';

// 极简手写关闭按钮
const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

// 极简手写制图分页按钮 (上一页)
const PrevIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);

// 极简手写制图分页按钮 (下一页)
const NextIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

// 放大图纸线框
const MaximizeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

const MinimizeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M4 14h6v-6M20 10h-6v6M14 10l7-7M10 14l-7 7" />
  </svg>
);

// 图纸丢失占位符 (剖面斜线线框)
const NoImageIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="3" y="3" width="18" height="18" rx="0" strokeDasharray="2,2" />
    <path d="M3 3l18 18M3 21L18 6" />
  </svg>
);

export default function ProjectModal({ project, onClose }) {
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const modalRef = useRef(null);

  const pages = project.pages || [];
  const currentPage = pages[currentPageIdx] || {};

  // 重置图片错误状态，当切换 Page 时
  useEffect(() => {
    setImageError(false);
  }, [currentPageIdx]);

  // 监听键盘事件进行分页或关闭
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPageIdx, isFullscreen]);

  const handlePrev = () => {
    if (currentPageIdx > 0) {
      setCurrentPageIdx(currentPageIdx - 1);
    }
  };

  const handleNext = () => {
    if (currentPageIdx < pages.length - 1) {
      setCurrentPageIdx(currentPageIdx + 1);
    }
  };

  // 生成纸张感占位背景
  const getGradientClass = (projectId) => {
    const gradients = {
      '01': 'from-[#0b0c0f] via-[#12141a] to-[#090a0c]',
      '02': 'from-[#0d0a08] via-[#171310] to-[#090a0c]',
      '03': 'from-[#080d0d] via-[#101718] to-[#090a0c]',
      '04': 'from-[#090a0c] via-[#111317] to-[#090a0c]',
    };
    return gradients[projectId] || 'from-[#121316] to-[#090a0c]';
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-white/90 backdrop-blur-md animate-fade-in-up">
      {/* 弹窗框：改用直角边框，瑞士极简风 */}
      <div
        ref={modalRef}
        className="relative w-full max-w-6xl h-[85vh] flex flex-col md:flex-row rounded-none overflow-hidden shadow-2xl border transition-all duration-300 bg-white border-slate-300 text-slate-800"
      >
        {/* 裁切线装饰 */}
        <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-slate-500/20"></div>
        <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-slate-500/20"></div>
        <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-slate-500/20"></div>
        <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-slate-500/20"></div>

        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-none transition-all cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 border border-slate-200"
          title="CLOSE / 关闭 (Esc)"
        >
          <CloseIcon />
        </button>

        {/* 左半部分/上方：图片展示区 */}
        <div className={`relative flex-1 bg-slate-950 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-border-light ${isFullscreen ? 'md:fixed md:inset-0 md:z-40 md:w-full md:h-full md:border-none' : ''}`}>
          
          {/* 全屏放大切换按钮 */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="absolute top-4 left-4 z-50 p-2 rounded-none transition-all bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hidden md:block cursor-pointer"
            title={isFullscreen ? 'EXIT FULLSCREEN / 退出' : 'FULLSCREEN / 全屏'}
          >
            {isFullscreen ? <MinimizeIcon /> : <MaximizeIcon />}
          </button>

          {/* 如果有图片且未出错，渲染图片 */}
          {!imageError && currentPage.image ? (
            <img
              src={`/projects/${currentPage.image}`}
              alt={currentPage.title}
              onError={() => setImageError(true)}
              className={`w-full h-full object-contain p-4 transition-transform duration-500 ${
                isFullscreen ? 'scale-100' : 'hover:scale-101'
              }`}
            />
          ) : (
            /* 图片缺失时的制图占位 */
            <div className={`w-full h-full p-8 flex flex-col items-center justify-center bg-gradient-to-br ${getGradientClass(project.id)} text-center relative`}>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
              
              <div className="w-14 h-14 border border-dashed border-slate-700/50 flex items-center justify-center text-primary mb-6 animate-float">
                <NoImageIcon />
              </div>
              
              <p className="mono-label text-[8px] text-primary/80 tracking-widest mb-2">
                [ DRAWING PLATE_0{currentPageIdx + 1} / 虚拟图纸占位 ]
              </p>
              
              <h4 className="font-display font-bold text-base text-white max-w-md">
                {currentPage.title}
              </h4>
              
              <div className="mt-6 p-5 max-w-md border border-slate-800/80 bg-slate-950/60 text-left rounded-none">
                <p className="mono-label text-[8px] text-accent mb-2">
                  SCHEMA_DETAILS / 本页设计要素：
                </p>
                <ul className="text-xs text-slate-400 space-y-1.5 list-none font-light">
                  {currentPage.visualHighlights ? (
                    currentPage.visualHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-primary">•</span>
                        <span>{hl}</span>
                      </li>
                    ))
                  ) : (
                    <li>项目总体设计渲染、区位及气候条件分析图表</li>
                  )}
                </ul>
              </div>
              
              <p className="font-mono text-[9px] text-slate-600 mt-6 max-w-sm">
                SRC: public/projects/{currentPage.image}
              </p>
            </div>
          )}

          {/* 全屏模式下的控制栏 */}
          {isFullscreen && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-4 bg-slate-950/90 border border-slate-800 px-6 py-2.5 rounded-none text-white font-mono text-[10px]">
              <button
                onClick={handlePrev}
                disabled={currentPageIdx === 0}
                className="disabled:opacity-20 hover:text-primary transition-colors cursor-pointer"
              >
                <PrevIcon />
              </button>
              <span>
                DWG_{project.id} | SHEET {currentPageIdx + 1} / {pages.length}
              </span>
              <button
                onClick={handleNext}
                disabled={currentPageIdx === pages.length - 1}
                className="disabled:opacity-20 hover:text-primary transition-colors cursor-pointer"
              >
                <NextIcon />
              </button>
              <button
                onClick={() => setIsFullscreen(false)}
                className="ml-2 pl-3 border-l border-slate-800 hover:text-red-400 transition-colors cursor-pointer"
              >
                EXIT
              </button>
            </div>
          )}
        </div>

        {/* 右半部分/下方：内容描述区 - 瑞士学术年鉴版式 */}
        <div className={`w-full md:w-[400px] flex flex-col justify-between p-6 md:p-8 bg-white ${isFullscreen ? 'md:hidden' : ''}`}>
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="mono-label text-[7px] border border-primary/30 px-2 py-0.5 text-primary">
                {project.category}
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                SHEET 0{currentPageIdx + 1} OF 0{pages.length}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-lg leading-snug mb-1 text-slate-900">
              {currentPage.title}
            </h3>
            
            <p className="mono-label text-[8px] text-slate-500 border-b pb-4 mb-4">
              {currentPage.subTitle || 'SITE GENERATION & DETAILS'}
            </p>

            {/* 描述内容 */}
            <div className="overflow-y-auto max-h-[35vh] md:max-h-[45vh] pr-2 space-y-4 text-xs leading-relaxed font-light text-slate-600">
              {currentPage.description ? (
                currentPage.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))
              ) : (
                <p>暂无本页设计细节说明。</p>
              )}
            </div>
          </div>

          {/* 底部导航控制器 */}
          <div className="pt-4 border-t mt-6 flex items-center justify-between border-slate-500/10">
            <button
              onClick={handlePrev}
              disabled={currentPageIdx === 0}
              className="p-2 rounded-none border transition-all flex items-center justify-center cursor-pointer border-slate-200 bg-slate-50 hover:border-slate-300 hover:text-primary disabled:opacity-20"
              title="PREV / 上一页 (←)"
            >
              <PrevIcon />
            </button>

            {/* 刻度点指示器 */}
            <div className="flex gap-2">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPageIdx(idx)}
                  className={`w-1.5 h-1.5 rounded-none transition-all duration-300 ${
                    idx === currentPageIdx
                      ? 'bg-primary w-4'
                      : 'text-slate-500'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={currentPageIdx === pages.length - 1}
              className="p-2 rounded-none border border-slate-200 bg-slate-50 hover:border-slate-300 hover:text-primary disabled:opacity-20"
              title="NEXT / 下一页 (→)"
            >
              <NextIcon />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
