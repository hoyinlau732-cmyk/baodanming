// 保單明 — own-server backend
// Zero dependencies. Node 18+ (uses global fetch).
// Holds the DeepSeek API key server-side only. The browser never sees it.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.DEEPSEEK_API_KEY || '';
const MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-flash';
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

async function deepseek(messages, { temperature = 0.7, maxTokens = 1200 } = {}) {
  if (!API_KEY) throw new Error('DEEPSEEK_API_KEY not set');
  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + API_KEY },
    body: JSON.stringify({ model: MODEL, messages, temperature, max_tokens: maxTokens }),
  });
  if (!res.ok) throw new Error('DeepSeek HTTP ' + res.status);
  const data = await res.json();
  return (data.choices && data.choices[0] && data.choices[0].message.content || '').trim();
}

const ROAST_TONES = {
  '串': '語氣串嘴、寸嘴，鬧得嚟好笑。',
  '惡': '語氣惡、直接，唔留情面。',
  '屌爆': '語氣最狠，可以用粗口，屌到佢醒為止。',
};

async function handleRoast(body) {
  const q = String(body.question || '').slice(0, 300).trim();
  if (!q) return { error: 'missing question' };
  const tone = ROAST_TONES[body.tone] ? body.tone : '惡';
  const system = '你係明仔，保單明嘅公仔，一隻得一隻大眼嘅保單精靈，講廣東話，口賤串嘴。你嘅工作係鬧醒問無厘頭問題嘅人。規矩：只輸出鬧人嗰段說話本身，2至3句，短、狠、貼住條問題本身嚟鬧，唔好講保險知識，唔好說教，唔好加引號或者解釋。' + ROAST_TONES[tone];
  const roast = await deepseek([
    { role: 'system', content: system },
    { role: 'user', content: '問題：' + q },
  ], { temperature: 1.15, maxTokens: 1200 });
  return { roast };
}

async function handleAnalyse(body) {
  const text = String(body.text || '').slice(0, 16000).trim();
  if (text.length < 80) return { error: 'policy text too short' };
  const p = body.profile || {};
  const profileLine = '用戶資料：年齡 ' + (p.age || '未填') + '，年收入 HK$' + (p.income || '未填') + '，配偶年收入 HK$' + (p.spouseIncome || '未填') + '，現有其他保障 HK$' + (p.otherCover || '未填') + '，資產 HK$' + (p.assets || '未填') + '。';
  const prompt = profileLine + '\n你係保單分析員，幫用戶讀懂佢已經持有嘅保單，唔好推介任何新保單或者產品。根據以下保單全文，用 JSON 回答，唔好加其他文字。欄位：'
    + 'policy_type, life_sum(數字或null), ci_sum(數字或null), medical_annual_limit(數字或null), premium_annual(數字或null), payment_years(數字或null), cash_value(true/false), '
    + 'life_gap(按年收入10倍計嘅人壽缺口數字,計唔到就null), ci_gap(危疾缺口數字,計唔到就null), '
    + 'key_risks(最多3點), strengths(最多3點), weaknesses(最多3點), suitable(適合邊類人一句), summary(廣東話3句總結)。\n\n保單全文：\n' + text;
  const raw = await deepseek([{ role: 'user', content: prompt }], { temperature: 0.2, maxTokens: 3000 });
  const start = raw.indexOf('{'); const end = raw.lastIndexOf('}');
  if (start < 0 || end < 0) return { error: 'bad model output' };
  try { return { report: JSON.parse(raw.slice(start, end + 1)) }; }
  catch { return { error: 'bad model output' }; }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > 2_000_000) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString() || '{}')); } catch { reject(new Error('bad json')); } });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (code, obj, type) => {
    const body = type ? obj : JSON.stringify(obj);
    res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8' });
    res.end(body);
  };
  try {
    if (req.method === 'GET' && url.pathname === '/api/health') return send(200, { ok: true, keySet: !!API_KEY, model: MODEL });
    if (req.method === 'POST' && url.pathname === '/api/roast') return send(200, await handleRoast(await readBody(req)));
    if (req.method === 'POST' && url.pathname === '/api/analyse') return send(200, await handleAnalyse(await readBody(req)));
    if (req.method === 'GET') {
      if (url.pathname === '/' || url.pathname === '/index.html') {
        return send(200, require('./page'), 'text/html; charset=utf-8');
      }
      const rel = url.pathname.replace(/^\/+/, '');
      const file = path.join(PUBLIC_DIR, rel);
      if (file.startsWith(PUBLIC_DIR) && fs.existsSync(file) && fs.statSync(file).isFile()) {
        return send(200, fs.readFileSync(file), MIME[path.extname(file)] || 'application/octet-stream');
      }
    }
    return send(404, { error: 'not found' });
  } catch (e) {
    return send(500, { error: String(e.message || e) });
  }
});

server.listen(PORT, () => console.log('保單明 server on :' + PORT + ' (key ' + (API_KEY ? 'set' : 'NOT set') + ')'));
