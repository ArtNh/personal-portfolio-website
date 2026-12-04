import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from './SvgIcons';

// 手写极简发送纸飞机
const SendIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const LoaderIcon = () => (
  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" strokeDasharray="6,4" />
  </svg>
);

const SuccessIcon = () => (
  <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12l3 3 5-6" />
  </svg>
);

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = '请输入您的尊姓大名';
    if (!formData.email.trim()) {
      tempErrors.email = '请输入您的邮箱地址';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = '请输入有效的邮箱格式';
    }
    if (!formData.message.trim()) tempErrors.message = '请输入您的留言内容';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // 模拟投递
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  const contactDetails = [
    { icon: <MailIcon className="w-4 h-4 text-primary" />, title: 'ELECTRONIC MAIL / 电子邮箱', value: 'a_cuijinlin@163.com', desc: '随时通过邮箱与我联系' },
    { icon: <PhoneIcon className="w-4 h-4 text-primary" />, title: 'CONTACT LINE / 联系电话', value: '+86 188 0065 3441', desc: '工作日 09:00 - 18:00' },
    { icon: <MapPinIcon className="w-4 h-4 text-primary" />, title: 'POSTAL LOCATION / 当前驻地', value: '陕西省汉中市 陕西理工大学', desc: '环设2201班 艺术展览馆' },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* 板块头部 */}
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight uppercase">
            04 CONTACT / <span className="text-primary serif-heading font-medium italic lowercase">建立联络</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mt-4"></div>
          <p className="mt-4 max-w-xl mx-auto font-mono text-[9px] tracking-widest uppercase opacity-60">
            CONNECT WITH CUI / 空间设计咨询与合作
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* 左栏：联络信息 (占 5 格) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-lg mb-4 text-slate-900">
              空间设计合作 & 简历查阅
            </h3>
            <p className="text-xs leading-relaxed font-light mb-6 text-slate-600">
              作为环境设计专业的毕业生，我期待能将我在韧性更新、适老化设计及商业声光电领域的研究与技术流带入实际项目中。如果您对我的设计方法或毕设细节感兴趣，期待您的来信与指教！
            </p>

            <div className="space-y-4">
              {contactDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-none border flex items-start gap-4 transition-colors bg-slate-50 border-slate-200 hover:bg-slate-100"
                >
                  <div className="p-2 border border-dashed border-slate-700/30 flex items-center justify-center bg-slate-900/10 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="mono-label text-[7px] text-slate-500">
                      {item.title}
                    </h4>
                    <p className="text-xs font-bold mt-0.5 text-slate-900">
                      {item.value}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右栏：信箱表单 (占 7 格) */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="p-8 rounded-none border text-center relative overflow-hidden flex flex-col items-center justify-center h-[380px] bg-white border-primary/30 shadow-sm">
                <div className="w-14 h-14 border border-dashed border-primary/30 flex items-center justify-center mb-6 animate-bounce">
                  <SuccessIcon />
                </div>
                <h4 className="text-base font-bold mb-2">MESSAGE DELIVERED / 留言提交成功！</h4>
                <p className="text-xs max-w-sm leading-relaxed mb-6 font-light text-slate-500">
                  感谢您的支持，崔金林已收到您的联络信息。我会在第一时间查收邮件并给您答复！
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 rounded-none border border-primary text-primary hover:bg-primary hover:text-white font-mono text-[9px] font-bold tracking-widest transition-all cursor-pointer"
                >
                  SEND AGAIN / 再次发送留言
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 rounded-none border space-y-5 relative bg-white border-slate-200 shadow-sm"
              >
                {/* 姓名与邮箱 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mono-label text-[7px] text-slate-500 block mb-1.5">
                      YOUR NAME / 姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-none border text-xs focus:outline-none transition-all bg-white border-slate-200 text-slate-800 focus:border-primary/60"
                      placeholder="您的姓名"
                    />
                    {errors.name && <p className="text-[9px] text-orange-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="mono-label text-[7px] text-slate-500 block mb-1.5">
                      EMAIL ADDRESS / 电子邮箱 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-none border text-xs focus:outline-none transition-all bg-white border-slate-200 text-slate-800 focus:border-primary/60"
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-[9px] text-orange-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* 留言主题 */}
                <div>
                  <label className="mono-label text-[7px] text-slate-500 block mb-1.5">
                    SUBJECT / 联络主题
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-none border text-xs focus:outline-none transition-all bg-white border-slate-200 text-slate-800 focus:border-primary/60"
                    placeholder="关于空间项目合作、毕业展交流等"
                  />
                </div>

                {/* 留言详情 */}
                <div>
                  <label className="mono-label text-[7px] text-slate-500 block mb-1.5">
                    MESSAGE / 联络留言 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-none border text-xs focus:outline-none transition-all resize-none bg-white border-slate-200 text-slate-800 focus:border-primary/60"
                    placeholder="请写下您想对我说的话..."
                  ></textarea>
                  {errors.message && <p className="text-[9px] text-orange-500 mt-1">{errors.message}</p>}
                </div>

                {/* 提交 */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3 rounded-none bg-primary hover:bg-primary/95 text-white font-mono text-[9px] font-bold tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <>
                      <LoaderIcon />
                      <span>DELIVERING / 投递中...</span>
                    </>
                  ) : (
                    <>
                      <SendIcon />
                      <span>SUBMIT MESSAGE / 发送留言</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
