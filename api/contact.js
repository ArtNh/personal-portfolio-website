// Vercel Serverless Function —— 真实收信接口
// 前端 POST /api/contact，这里把留言发到邮箱。
//
// 两条通道，按环境变量自动选择：
//   A) Resend（推荐，发件人是自己的域名，如 noreply@artnh.cn）
//        RESEND_API_KEY=re_xxxx
//        MAIL_FROM="ArtNh 作品集 <noreply@artnh.cn>"   ← 域名必须在 Resend 验证过
//        MAIL_TO=a_cuijinlin@163.com
//   B) SMTP 兜底（发件地址只能是登录账号本身）
//        SMTP_HOST=smtp.163.com  SMTP_PORT=465
//        SMTP_USER=a_cuijinlin@163.com  SMTP_PASS=<163 授权码>
//        MAIL_TO=a_cuijinlin@163.com
// 两条都没配时返回 503，前端自动降级到「打开邮件客户端」。

import nodemailer from 'nodemailer';

const clean = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, code: 'METHOD_NOT_ALLOWED' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, code: 'BAD_JSON' });
    }
  }
  body = body || {};

  const name = clean(body.name, 80);
  const email = clean(body.email, 160);
  const subject = clean(body.subject, 160);
  const message = clean(body.message, 4000);
  const honey = clean(body.company, 80); // 蜜罐：机器人会填，人看不到

  if (honey) return res.status(200).json({ ok: true }); // 静默丢弃
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, code: 'MISSING_FIELD' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, code: 'BAD_EMAIL' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO || user;
  // MAIL_FROM 只填邮箱也能用，显示名自动补上
  const rawFrom = (process.env.MAIL_FROM || 'noreply@artnh.cn').trim();
  const mailFrom = rawFrom.includes('<') ? rawFrom : `ArtNh 作品集 <${rawFrom}>`;

  // 两条通道都没配 → 让前端降级到 mailto，而不是假装成功
  if (!resendKey && !(host && user && pass)) {
    return res.status(503).json({ ok: false, code: 'MAIL_NOT_CONFIGURED' });
  }

  try {
    const text = [
      `称呼：${name}`,
      `邮箱：${email}`,
      `主题：${subject || '（未填）'}`,
      '',
      message,
      '',
      '—— 来自作品集联系表单',
    ].join('\n');

    // 发件地址只能是认证账号本身（SMTP 限制，不能冒充访客），
    // 但「显示名 + 主题」可以带上访客信息，Reply-To 指向访客邮箱：
    // 你点「回复」就是回给访客本人。
    const displayName = `${name}（作品集来信）`;

    const html = `<div style="font:14px/1.75 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#1a1a1a">
      <p style="margin:0 0 14px;font:11px/1.6 ui-monospace,monospace;letter-spacing:.1em;color:#8a8f98">
        NEW MESSAGE / 作品集表单
      </p>
      <table style="border-collapse:collapse;margin:0 0 16px">
        <tr><td style="padding:4px 14px 4px 0;color:#8a8f98">称呼</td><td style="padding:4px 0"><b>${esc(name)}</b></td></tr>
        <tr><td style="padding:4px 14px 4px 0;color:#8a8f98">邮箱</td><td style="padding:4px 0"><a href="mailto:${esc(email)}" style="color:#c8102e">${esc(email)}</a></td></tr>
        <tr><td style="padding:4px 14px 4px 0;color:#8a8f98">主题</td><td style="padding:4px 0">${esc(subject || '（未填）')}</td></tr>
      </table>
      <div style="border-left:2px solid #c8102e;padding:2px 0 2px 14px;white-space:pre-wrap">${esc(message)}</div>
      <p style="margin:20px 0 0;color:#9aa0a8;font-size:12px">—— 来自 www.artnh.cn 联系表单 · 直接点「回复」即可联系来信人</p>
    </div>`;

    const mailSubject = `[作品集] ${name}${subject ? ' · ' + subject : ''}`;

    if (resendKey) {
      // A) Resend：发件人用自己的域名，收件人直接点回复即回到访客
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: mailFrom,
          to: [to],
          reply_to: email,
          subject: mailSubject,
          text,
          html,
        }),
      });
      if (!r.ok) {
        const detail = await r.text();
        console.error('[contact] resend failed:', r.status, detail.slice(0, 300));
        return res.status(502).json({ ok: false, code: 'SEND_FAILED' });
      }
      return res.status(200).json({ ok: true, channel: 'resend' });
    }

    // B) SMTP 兜底
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 12000,
      greetingTimeout: 12000,
      socketTimeout: 20000,
    });

    await transporter.sendMail({
      from: `"${displayName}" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject: mailSubject,
      text,
      html,
    });

    return res.status(200).json({ ok: true, channel: 'smtp' });
  } catch (err) {
    console.error('[contact] send failed:', err && err.message);
    return res.status(502).json({ ok: false, code: 'SEND_FAILED' });
  }
}
