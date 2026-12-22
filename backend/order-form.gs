/**
 * Order form backend. Runs in Google Apps Script, not on the website.
 * Each message from the site's form goes to EMAIL_TO and to Kian's Telegram.
 *
 * Never commit the bot token: this repository is public. Paste it only into
 * the copy that lives in the Google account.
 *
 * Setup:
 *   1. In Telegram, open @BotFather, send /newbot, and copy the token.
 *   2. Open the new bot and press Start.
 *   3. Paste this file into a new project at script.google.com, with the token below.
 *   4. Run "setup" once and allow access. A test message arrives in both places.
 *   5. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *   6. Put the web app address in contactInfo.formEndpoint in js/config.js.
 */
const BOT_TOKEN = "";
const EMAIL_TO = "mh.abarnak@gmail.com";
const TELEGRAM_USERNAME = "Emc2_17";
const MAX_PER_HOUR = 30;

function setup() {
  if (!BOT_TOKEN) throw new Error("Paste the bot token into BOT_TOKEN first.");
  const res = UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
  // Only the owner's own chat counts, in case someone else has found the bot
  const update = JSON.parse(res.getContentText()).result.find(
    (u) =>
      u.message &&
      u.message.chat.type === "private" &&
      (u.message.chat.username || "").toLowerCase() === TELEGRAM_USERNAME.toLowerCase()
  );
  if (!update) throw new Error(`Open the bot from @${TELEGRAM_USERNAME}, press Start, then run setup again.`);
  PropertiesService.getScriptProperties().setProperty("CHAT_ID", String(update.message.chat.id));

  const test = { name: "تست", email: EMAIL_TO, message: "فرم سفارش سایت وصل شد." };
  sendEmail(test);
  sendTelegram(test);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.website) return reply(true); // Hidden field: only bots fill it in

    const order = {
      name: clean(data.name, 100).replace(/\s+/g, " "),
      email: clean(data.email, 200),
      message: clean(data.message, 8000),
    };
    if (!order.name || !order.message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(order.email)) {
      return reply(false);
    }
    if (isOverLimit()) return reply(false);

    // One channel failing must not stop the other
    const delivered = [sendEmail, sendTelegram].map((send) => {
      try {
        send(order);
        return true;
      } catch (err) {
        console.error(`${send.name} failed`);
        return false;
      }
    });
    return reply(delivered.some(Boolean));
  } catch (err) {
    return reply(false);
  }
}

function sendEmail(order) {
  MailApp.sendEmail({
    to: EMAIL_TO,
    replyTo: order.email,
    subject: `سفارش سایت: ${order.name}`,
    body: format(order),
  });
}

function sendTelegram(order) {
  const chatId = PropertiesService.getScriptProperties().getProperty("CHAT_ID");
  if (!BOT_TOKEN || !chatId) throw new Error("Telegram is not set up");
  let text = format(order);
  if (text.length > 4000) text = `${text.slice(0, 3900)}\n\n(ادامه در ایمیل)`; // Telegram allows 4096
  UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ chat_id: chatId, text }),
  });
}

function format(order) {
  return `پیام تازه از فرم سایت\n\nنام: ${order.name}\nایمیل: ${order.email}\n\n${order.message}`;
}

function clean(value, max) {
  return String(value || "").trim().slice(0, max);
}

function isOverLimit() {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const cache = CacheService.getScriptCache();
    const key = `count-${Math.floor(Date.now() / 3600000)}`;
    const count = Number(cache.get(key)) || 0;
    cache.put(key, String(count + 1), 3600);
    return count >= MAX_PER_HOUR;
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
