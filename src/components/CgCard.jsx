import { useRef, useState } from 'react';

// 播放标记：极简三角
const PlayIcon = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

// 四角裁切标
const CornerMarks = () => (
  <>
    <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/25 group-hover:border-[#c8102e] transition-colors duration-300 pointer-events-none z-20" />
    <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/25 group-hover:border-[#c8102e] transition-colors duration-300 pointer-events-none z-20" />
    <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/25 group-hover:border-[#c8102e] transition-colors duration-300 pointer-events-none z-20" />
    <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/25 group-hover:border-[#c8102e] transition-colors duration-300 pointer-events-none z-20" />
  </>
);

export default function CgCard({ project, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  const hasVideo = Boolean(project.video);

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setVideoReady(false);
      }}
      className="group relative cursor-pointer bg-[#0f0f11] border border-white/10 hover:border-[#c8102e]/60 transition-colors duration-300"
    >
      <CornerMarks />

      {/* 媒体区 16:9 */}
      <div className="relative aspect-video overflow-hidden bg-[#070708]">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />

        {/* 视频：悬停才挂载，离开即卸载，避免同时解码多路 */}
        {hasVideo && hovered && (
          <video
            ref={videoRef}
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* 压暗层，保证文字可读 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/40 pointer-events-none" />

        {/* 左上：分类 */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2 py-1 border border-white/20 bg-black/45 backdrop-blur-sm">
          <span className="w-1 h-1 bg-[#c8102e]" />
          <span className="font-mono text-[11.5px] tracking-[0.15em] text-white/80 uppercase">
            {project.kind} / {project.kindCn}
          </span>
        </div>

        {/* 右上：编号 */}
        <span className="absolute top-3 right-3 z-10 font-mono text-[12px] tracking-[0.2em] text-white/45 group-hover:text-[#c8102e] transition-colors duration-300">
          {project.code}
        </span>

        {/* 右下：时长 / 静帧 */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 font-mono text-[11.5px] tracking-[0.15em] text-white/55">
          {hasVideo ? (
            <>
              <PlayIcon />
              <span>{project.runtime}</span>
            </>
          ) : (
            <span className="border border-white/20 px-1.5 py-0.5">STILL</span>
          )}
        </div>
      </div>

      {/* 信息条 */}
      <div className="relative px-5 pt-4 pb-5 border-t border-white/5">
        {/* Hover 时红线自左展开 */}
        <span className="absolute top-0 left-0 h-[1px] w-0 bg-[#c8102e] group-hover:w-full transition-all duration-500" />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-sans font-black text-lg text-white tracking-tight leading-none mb-2">
              {project.title}
            </h3>
            <p className="font-mono text-[11.5px] tracking-[0.18em] text-white/35 uppercase truncate">
              {project.subtitle}
            </p>
          </div>
          <span className="font-mono text-[12px] text-white/25 shrink-0 pt-1">{project.year}</span>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed font-light text-white/45 line-clamp-2">
          {project.tagline}
        </p>

        <div className="mt-4 flex items-center gap-1.5 font-mono text-[11.5px] tracking-[0.18em] uppercase text-white/30 group-hover:text-[#c8102e] transition-colors duration-300">
          <span>OPEN_CASE / 查看解析</span>
          <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </article>
  );
}
