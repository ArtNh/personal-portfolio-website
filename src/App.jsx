import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import CgShowcase from './components/CgShowcase';
import AvatarSection from './components/AvatarSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ClickEffect from './components/ClickEffect';
import GlobalRuler from './components/GlobalRuler';
import BackgroundArchitecture from './components/BackgroundArchitecture';

function App() {
  return (
    <div className="min-h-screen transition-colors duration-300 grid-bg-light text-slate-800 bg-architectural relative">
      <BackgroundArchitecture />
      {/* 全局纵贯全站的制图刻度尺 */}
      <GlobalRuler />

      {/* 全局点击建筑线条特效 */}
      <ClickEffect />

      {/* 导航栏 */}
      <Header />

      {/* 首页欢迎屏幕 */}
      <HeroSection />

      {/* 理性分隔线 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[1px] w-full bg-slate-200"></div>
      </div>

      {/* 关于我 / 简历哲学 */}
      <AboutMe />

      {/* 理性分隔线 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[1px] w-full bg-slate-200"></div>
      </div>

      {/* 项目展示中心 */}
      <Projects />

      {/* CG / Blender 影像实验室 */}
      <CgShowcase />

      {/* 个人虚拟形象（可交互 3D） */}
      <AvatarSection />

      {/* 联系表单 */}
      <ContactForm />

      {/* 页脚 */}
      <Footer />
    </div>
  );
}

export default App;

