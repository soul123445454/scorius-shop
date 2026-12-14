import nodemailer from "nodemailer";

export function mailConfigured() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter = null;

function getTransport() {
  if (transporter) return transporter;
  if (!mailConfigured()) return null;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  return transporter;
}

export async function sendInvite(email, link, role) {
  const tx = getTransport();
  if (!tx) return { sent: false };
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  await tx.sendMail({
    from,
    to: email,
    subject: "SCORIUS admin урилга",
    text: `Сайн байна уу?\n\nТанд SCORIUS онлайн дэлгүүрийн ${role === "owner" ? "owner" : "admin"} эрх нээгдлээ.\n\nДараах линкээр орж нууц үгээ үүсгэнэ үү:\n${link}\n\nЛинк 7 хоногийн дотор хүчинтэй.`,
    html: `<p>Сайн байна уу?</p><p>Танд <b>SCORIUS</b> онлайн дэлгүүрийн <b>${role === "owner" ? "owner" : "admin"}</b> эрх нээгдлээ.</p><p><a href="${link}">Нууц үгээ үүсгэх</a></p><p>Линк 7 хоногийн дотор хүчинтэй.</p>`
  });
  return { sent: true };
}

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// order notifications go to the owner's mailbox; recipient can be overridden
// with ORDER_NOTIFY_TO, otherwise the SMTP account itself is used
export async function sendOrderNotification(order) {
  const tx = getTransport();
  if (!tx) return { sent: false };
  const to = process.env.ORDER_NOTIFY_TO || process.env.SMTP_USER;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const when = new Date(order.createdAt || Date.now()).toLocaleString("mn-MN", {
    timeZone: "Asia/Ulaanbaatar"
  });
  const rows = [
    ["Захиалгын код", order.id],
    ["Бараа", order.productName],
    ["Үнэ", `${Number(order.amount || 0).toLocaleString("en-US")}₮`],
    ["Хэмжээ", order.size || "—"],
    ["Өнгө", order.color || "—"],
    ["Захиалагч", order.customerName],
    ["Утас", order.phone],
    ["И-мэйл", order.email || "—"],
    ["Төлбөр", order.method === "qpay" ? "QPay" : "Дансаар"],
    ["Тэмдэглэл", order.note || "—"],
    ["Огноо", when]
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px">
    <h2 style="margin:0 0 4px">Шинэ захиалга</h2>
    <p style="margin:0 0 16px;color:#666">${esc(order.productName)} · ${Number(order.amount || 0).toLocaleString("en-US")}₮</p>
    <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="border-bottom:1px solid #eee;color:#666;white-space:nowrap">${esc(k)}</td><td style="border-bottom:1px solid #eee;font-weight:600">${esc(v)}</td></tr>`
        )
        .join("")}
    </table>
    <p style="margin:16px 0 0"><a href="https://scorius-shop.onrender.com/admin">Админ панель нээх</a></p>
  </div>`;
  await tx.sendMail({
    from,
    to,
    subject: `Шинэ захиалга · ${order.productName} · ${Number(order.amount || 0).toLocaleString("en-US")}₮`,
    text,
    html
  });
  return { sent: true };
}
