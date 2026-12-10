import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from './SvgIcons';

const EMAIL = 'a_cuijinlin@163.com';
const PHONE = '+86 188 0065 3441';

const SendIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);
const CopyIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="9" y="9" width="12" height="12" />
    <path d="M5 15V3h12" />
  </svg>
);
const Spinner = () => (
  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="9" strokeDasharray="6,5" />
  </svg>
);
const CheckIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="10" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </svg>
);

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', company: '' });
  const [errors, setErrors] = useState({});
  // idle | sending | sent | fallback | error
  const [status, setStatus] = useState('idle');
  const [notice, setNotice] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');
  const [copied, setCopied] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = '请填写怎么称呼你';
    if (!form.email.trim()) e.email = '请填写邮箱，方便我回复';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = '邮箱格式似乎不对';
    if (!form.message.trim()) e.message = '请简单说下需求';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMailto = () => {
    const subject = form.subject.trim() || `来自作品集的联系 · ${form.name}`;
    const body = [
      `你好，我是 ${form.name}（${form.email}）。`,
      '',
      form.message,
      '',
      '—— 由 cui-jinlin 作品集生成',
    ].join('\n');
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    setNotice('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const ct = res.headers.get('content-type') || '';
      const data = ct.includes('application/json') ? await res.json() : null;

      if (res.ok && data && data.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '', company: '' });
        return;
      }

      // 接口不存在 / 未配置 SMTP → 老老实实降级到邮件客户端
      if (!data || res.status === 404 || (data && data.code === 'SMTP_NOT_CONFIGURED')) {
        const href = buildMailto();
        setMailtoHref(href);
        setStatus('fallback');
        setNotice(
          data && data.code === 'SMTP_NOT_CONFIGURED'
            ? '服务器还没配邮件通道（缺 SMTP 授权码），已改用你自己的邮件客户端发送。'
            : '当前是本地预览环境，没有后端，已改用你自己的邮件客户端发送。'
        );
        window.location.href = href;
        return;
      }

      setStatus('error');
      setNotice(
        data && data.code === 'SEND_FAILED'
          ? '服务器发信失败，可能是 SMTP 授权码或端口不对。直接发邮件给我更稳。'
          : '提交没成功。直接发邮件给我更快。'
      );
    } catch {
      const href = buildMailto();
      setMailtoHref(href);
      setStatus('fallback');
      setNotice('网络或接口异常，已改用你自己的邮件客户端发送。');
      window.location.href = href;
    }
  };

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('fail');
    }
  };

  const details = [
    { icon: <MailIcon className="w-4 h-4 text-[#c8102e]" />, label: '邮箱 / EMAIL', value: EMAIL, key: 'email' },
    { icon: <PhoneIcon className="w-4 h-4 text-[#c8102e]" />, label: '电话 / PHONE', value: PHONE, key: 'phone' },
    { icon: <MapPinIcon className="w-4 h-4 text-[#c8102e]" />, label: '驻地 / BASE', value: '陕西 · 汉中', key: 'loc' },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-[#c8102e]" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-400">
              CONTACT / 合作与简历
            </span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-[38px] tracking-tight uppercase text-slate-900 leading-none">
            05 CONTACT /{' '}
            <span className="font-serif italic font-light lowercase text-[#c8102e]">建立联络</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.8] text-slate-500 font-light">
            场景外包、三渲二、产品动画、角色模型修复都可以聊。
            表单有真后端：提交后会经 SMTP 直接进我的邮箱；万一通道没配好，会自动切换成你的邮件客户端，不会让你白写。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 左：联络信息 */}
          <div className="lg:col-span-5">
            <div className="border border-slate-300 bg-[#f7f6f3]">
              {details.map((d, i) => (
                <div
                  key={d.key}
                  className={`flex items-center gap-4 px-5 py-4 ${i > 0 ? 'border-t border-slate-200' : ''}`}
                >
                  <span className="p-2 border border-slate-300 bg-white shrink-0">{d.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      {d.label}
                    </p>
                    <p className="text-[13px] font-medium text-slate-800 mt-0.5 break-words">{d.value}</p>
                  </div>
                  {d.key !== 'loc' && (
                    <button
                      onClick={() => copy(d.value, d.key)}
                      className="shrink-0 flex items-center gap-1.5 px-2 py-1 border border-slate-300 bg-white hover:border-slate-500 font-mono text-[10px] tracking-[0.08em] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                      title="复制"
                    >
                      <CopyIcon />
                      {copied === d.key ? '已复制' : '复制'}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 p-5 border border-slate-200 bg-white">
              <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase mb-2">
                回复时间 / RESPONSE
              </p>
              <p className="text-[13px] leading-[1.8] text-slate-600 font-light">
                通常 24 小时内回信。谈合作请顺手附上项目类型、时间要求和预算区间，我这边能一次回到底。
              </p>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 flex items-center justify-between px-5 py-3 bg-slate-900 hover:bg-[#c8102e] text-white transition-colors group"
            >
              <span className="font-mono text-[11px] font-bold tracking-[0.12em]">
                不填表，直接写邮件
              </span>
              <SendIcon />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="mt-3 flex items-center justify-between px-5 py-3 border border-slate-300 bg-white hover:border-[#c8102e] hover:text-[#c8102e] text-slate-700 transition-colors"
            >
              <span className="font-mono text-[11px] font-bold tracking-[0.12em]">
                下载简历 / RESUME
              </span>
              <span className="font-mono text-[11px]">PDF ↗</span>
            </a>
          </div>

          {/* 右：表单 */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <div className="p-8 border border-[#c8102e]/30 bg-white text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 border border-[#c8102e]/40 text-[#c8102e] mb-5">
                  <CheckIcon />
                </div>
                <h3 className="font-sans font-black text-[18px] text-slate-900">
                  已投递 / DELIVERED
                </h3>
                <p className="mt-3 text-[13px] leading-[1.8] text-slate-600 font-light max-w-md mx-auto">
                  邮件已经通过服务器发到我的邮箱，我 24 小时内回你。
                  没收到回复就说明漏了，请直接打电话或再发一封。
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-5 py-2 border border-slate-300 bg-white hover:border-[#c8102e] hover:text-[#c8102e] font-mono text-[11px] tracking-[0.1em] text-slate-600 transition-colors cursor-pointer"
                >
                  再写一封
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 sm:p-7 border border-slate-300 bg-white" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cf-name" className="block font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase mb-1.5">
                      称呼 / NAME <span className="text-[#c8102e]">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3 py-2.5 border border-slate-300 text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-[#c8102e]"
                      placeholder="怎么称呼你"
                    />
                    {errors.name && <p className="mt-1 text-[11px] text-[#c8102e]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-email" className="block font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase mb-1.5">
                      邮箱 / EMAIL <span className="text-[#c8102e]">*</span>
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2.5 border border-slate-300 text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-[#c8102e]"
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-[11px] text-[#c8102e]">{errors.email}</p>}
                  </div>
                </div>

                {/* 蜜罐：人看不见，机器人会填 */}
                <input
                  tabIndex="-1"
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                  name="company"
                />

                <div className="mt-4">
                  <label htmlFor="cf-subject" className="block font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase mb-1.5">
                    主题 / SUBJECT
                  </label>
                  <input
                    id="cf-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-300 text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-[#c8102e]"
                    placeholder="例如：场景外包询价 / 简历投递 / 毕设交流"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="cf-message" className="block font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase mb-1.5">
                    内容 / MESSAGE <span className="text-[#c8102e]">*</span>
                  </label>
                  <textarea
                    id="cf-message"
                    rows="5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3 py-2.5 border border-slate-300 text-[13.5px] leading-relaxed text-slate-800 bg-white focus:outline-none focus:border-[#c8102e] resize-none"
                    placeholder="项目类型、时间要求、预算区间，或者就想说句话都行。"
                  />
                  {errors.message && <p className="mt-1 text-[11px] text-[#c8102e]">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-5 w-full py-3 bg-slate-900 hover:bg-[#c8102e] disabled:opacity-60 text-white font-mono text-[11px] font-bold tracking-[0.14em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status === 'sending' ? <Spinner /> : <SendIcon />}
                  {status === 'sending' ? '发送中 / SENDING' : '发送留言 / SEND'}
                </button>

                {(status === 'fallback' || status === 'error') && (
                  <div className={`mt-4 p-4 border ${status === 'error' ? 'border-[#c8102e]/40 bg-[#c8102e]/[0.04]' : 'border-slate-300 bg-slate-50'}`}>
                    <p className="text-[12.5px] leading-relaxed text-slate-700">{notice}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copy(EMAIL, 'mail2')}
                        className="px-3 py-1.5 border border-slate-300 bg-white hover:border-slate-500 font-mono text-[11px] text-slate-700 transition-colors cursor-pointer"
                      >
                        {copied === 'mail2' ? '已复制 ✓' : `复制 ${EMAIL}`}
                      </button>
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="px-3 py-1.5 border border-slate-300 bg-white hover:border-slate-500 font-mono text-[11px] text-slate-700 transition-colors"
                        >
                          再试一次打开邮件 →
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <p className="mt-3 text-[11.5px] leading-relaxed text-slate-400">
                  提交后会先尝试服务器直发；如果服务器没配好 SMTP，会自动打开你的邮件客户端，并把内容预填好 —— 两种情况你都不会白写一遍。
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
