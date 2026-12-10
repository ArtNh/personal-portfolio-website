import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutMe from './components/AboutMe';
import Projects from './components/SpatialArchive';
import CgShowcase from './components/CgShowcase';
import AvatarSection from './components/AvatarSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ClickEffect from './components/ClickEffect';
import GlobalRuler from './components/GlobalRuler';
import BackgroundArchitecture from './components/BackgroundArchitecture';

// 板块顺序：作品在最前。招聘方和客户不会先看履历。
const Divider = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="h-[1px] w-full bg-slate-200" />
  </div>
);

function App() {
  return (
    <div className="min-h-screen transition-colors duration-300 grid-bg-light text-slate-800 bg-architectural relative">
      <BackgroundArchitecture />
      {/* 全局纵贯全站的制图刻度尺 */}
      <GlobalRuler />
      <ClickEffect />

      <Header />

      {/* 首屏 */}
      <HeroSection />

      {/* 01 Blender 影像（主场） */}
      <CgShowcase />
      <Divider />

      {/* 02 空间档案（背景） */}
      <Projects />
      <Divider />

      {/* 03 履历档案 */}
      <AboutMe />
      <Divider />

      {/* 04 个人虚拟形象 */}
      <AvatarSection />

      {/* 05 联络 */}
      <ContactForm />

      <Footer />
    </div>
  );
}

export default App;
