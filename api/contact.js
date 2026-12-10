// Vercel Serverless Function —— 真实收信接口
// 前端 POST /api/contact，这里通过 SMTP 把留言发到邮箱。
// 环境变量（在 Vercel 项目 Settings → Environment Variables 里填）：
//   SMTP_HOST=smpt.163.com      163 邮箱填 smtp.163.com
//   SMTP_PORT=465
//   SMTP_USER=a_cuijinlin@163.com
//   SMTP_PASS=<163 邮箱的“SMTP/IMAP 授权码”，不是登录密码>
//   MAIL_TO=a_cuijinlin@163.com   （可选，默认发给 SMTP_USER）
// 没配 SMTP 时返回 503，前端会自动降级到「打开邮件客户端」。

import nodemailer from 'nodemailer';

const clean = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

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

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO || user;

  if (!host || !user || !pass) {
    // 明确告诉前端：通道没配好，请降级到 mailto，而不是假装成功
    return res.status(503).json({ ok: false, code: 'SMTP_NOT_CONFIGURED' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 12000,
      greetingTimeout: 12000,
      socketTimeout: 20000,
    });

    const text = [
      `称呼：${name}`,
      `邮箱：${email}`,
      `主题：${subject || '（未填）'}`,
      '',
      message,
      '',
      '—— 来自作品集联系表单',
    ].join('\n');

    await transporter.sendMail({
      from: `"作品集留言" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject: `[作品集] ${subject || `${name} 的留言`}`,
      text,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed:', err && err.message);
    return res.status(502).json({ ok: false, code: 'SEND_FAILED' });
  }
}
