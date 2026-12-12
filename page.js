// 保單明 frontend page, served by server.js at /
module.exports = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>保單明 — 幫你讀懂你份保單</title>
<link rel="icon" href="assets/mingjai-icon.webp">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: "PingFang HK", "Microsoft JhengHei", system-ui, sans-serif; color: #111; background: #fff; line-height: 1.6; }
  .wrap { max-width: 760px; margin: 0 auto; padding: 0 20px; }
  header { display: flex; align-items: center; gap: 12px; padding: 18px 0; border-bottom: 3px solid #111; }
  header img { width: 44px; height: 44px; border-radius: 10px; }
  header b { font-size: 24px; letter-spacing: 2px; }
  header span { color: #e01e26; font-weight: 700; }
  section { padding: 56px 0 8px; }
  h1 { font-size: 40px; line-height: 1.25; font-weight: 900; }
  h1 .red { color: #e01e26; }
  h2 { font-size: 28px; font-weight: 900; margin-bottom: 10px; }
  p.lead { color: #444; margin-top: 12px; font-size: 17px; }
  .hero-img { width: 100%; max-width: 520px; display: block; margin: 28px auto 0; }
  .bubble { background: #111; color: #fff; padding: 14px 18px; font-size: 18px; font-weight: 700; margin-top: 20px; }
  .bubble .red { color: #ff5a5f; }
  textarea, input { width: 100%; font: inherit; padding: 12px; border: 2px solid #111; background: #fff; margin-top: 8px; }
  button { font: inherit; font-weight: 800; background: #e01e26; color: #fff; border: 2px solid #111; padding: 12px 22px; cursor: pointer; margin-top: 14px; }
  button.ghost { background: #fff; color: #111; }
  button:disabled { opacity: .5; cursor: wait; }
  .tones { display: flex; gap: 8px; margin-top: 12px; }
  .tones button { margin-top: 0; background: #fff; color: #111; padding: 8px 16px; }
  .tones button.on { background: #111; color: #fff; }
  .roast-out { position: relative; border: 3px solid #111; padding: 20px; margin-top: 18px; font-size: 19px; font-weight: 700; display: none; }
  .stamp { position: absolute; top: -14px; right: 14px; background: #e01e26; color: #fff; font-weight: 900; padding: 4px 12px; transform: rotate(6deg); }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  @media (max-width: 560px) { .grid { grid-template-columns: 1fr; } h1 { font-size: 32px; } }
  .consent { border: 2px solid #111; padding: 16px; margin-top: 16px; font-size: 14px; color: #333; background: #fafafa; }
  .consent label { display: flex; gap: 10px; align-items: flex-start; margin-top: 10px; font-weight: 700; color: #111; }
  .consent input { width: auto; margin-top: 4px; }
  .drop { border: 3px dashed #111; padding: 28px; text-align: center; margin-top: 14px; cursor: pointer; }
  .report { border: 3px solid #111; padding: 20px; margin-top: 20px; display: none; }
  .report h3 { font-size: 20px; margin: 14px 0 6px; }
  .report ul { margin-left: 20px; }
  .num { font-size: 30px; font-weight: 900; }
  .muted { color: #666; font-size: 14px; }
  footer { border-top: 3px solid #111; margin-top: 64px; padding: 24px 0 48px; font-size: 13px; color: #555; }
</style>
</head>
<body>
<div class="wrap">
  <header><img src="assets/mingjai-icon.webp" alt="明仔"><b>保單<span>明</span></b></header>

  <section>
    <h1>份保單買咗咁多年，<br>你<span class="red">真係知佢保乜？</span></h1>
    <p class="lead">保單明唔賣保險。我哋只做一件事：幫你讀懂你已經買咗嗰份保單。</p>
    <img class="hero-img" src="assets/mingjai-full.webp" alt="明仔">
    <div class="bubble">我係明仔。呢隻眼，幫你睇穿份保單。<span class="red">唔明，就問我。</span></div>
  </section>

  <section>
    <h2>問明仔</h2>
    <p class="muted">咩無厘頭問題都可以問，佢會即刻鬧返你轉頭。</p>
    <div class="tones" id="tones">
      <button data-tone="串">串</button><button data-tone="惡" class="on">惡</button><button data-tone="屌爆">屌爆</button>
    </div>
    <textarea id="q" rows="2" placeholder="例如：剃毛鎅親條J，保險有冇得賠？"></textarea>
    <button id="ask">鬧我</button>
    <button id="again" class="ghost" style="display:none">再鬧一次</button>
    <div class="roast-out" id="roastOut"><span class="stamp" id="stamp">戇鳩</span><span id="roastText"></span></div>
  </section>

  <section>
    <h2>上載你份保單</h2>
    <div class="grid">
      <input id="age" type="number" placeholder="年齡">
      <input id="income" type="number" placeholder="年收入 (HK$)">
      <input id="spouse" type="number" placeholder="配偶年收入 (HK$，冇就留空)">
      <input id="other" type="number" placeholder="其他已有保障額 (HK$，冇就留空)">
    </div>
    <div class="consent">
      <b>上載之前，講明一件事：</b>
      <br>你份保單會由 AI 分析，會用到你嘅個人同保單資料。AI 可能出錯，結果只供參考，唔係專業建議。
      <div style="margin-top:12px; display:flex; gap:10px;">
        <button id="agreeYes" style="margin-top:0">同意，用</button>
        <button id="agreeNo" class="ghost" style="margin-top:0">唔同意</button>
      </div>
      <p class="muted" id="consentState" style="margin-top:8px"></p>
    </div>
    <div class="drop" id="drop">㩒呢度揀保單 PDF（可多份）<input type="file" id="file" accept="application/pdf" multiple hidden></div>
    <p class="muted" id="fileName"></p>
    <button id="analyse" disabled>開始分析</button>
    <div class="report" id="report"></div>
  </section>

  <footer>
    保單明只幫用戶讀懂自己持有嘅保單，並不銷售、推介或轉介任何保險產品。本站所有 AI 分析結果只供參考，不構成保險、財務或法律建議，亦不保證準確或完整；用戶應自行核實，並在作任何決定前諮詢持牌顧問。營運者不對用戶依據分析結果所作嘅任何決定負責。保單文件經用戶同意後交由 AI 系統分析。
  </footer>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  let tone = '惡';
  document.getElementById('tones').addEventListener('click', e => {
    if (e.target.dataset.tone) {
      tone = e.target.dataset.tone;
      document.querySelectorAll('#tones button').forEach(b => b.classList.toggle('on', b.dataset.tone === tone));
    }
  });
  const stamps = { '串': '串柒你', '惡': '戇鳩', '屌爆': '冇得救' };
  async function ask() {
    const q = document.getElementById('q').value.trim();
    if (!q) return;
    const btn = document.getElementById('ask'); btn.disabled = true; btn.textContent = '明仔諗緊…';
    try {
      const r = await fetch('/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, tone }) });
      const d = await r.json();
      document.getElementById('roastText').textContent = d.roast || '明仔唔得閒，陣間再問。';
      document.getElementById('stamp').textContent = stamps[tone];
      document.getElementById('roastOut').style.display = 'block';
      document.getElementById('again').style.display = 'inline-block';
    } catch { document.getElementById('roastText').textContent = '連唔到伺服器，陣間再試。'; document.getElementById('roastOut').style.display = 'block'; }
    btn.disabled = false; btn.textContent = '鬧我';
  }
  document.getElementById('ask').addEventListener('click', ask);
  document.getElementById('again').addEventListener('click', ask);

  let pdfText = '';
  const drop = document.getElementById('drop'), fileInput = document.getElementById('file');
  drop.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const names = [];
    pdfText = '';
    for (const f of fileInput.files) {
      names.push(f.name);
      const buf = await f.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const tc = await page.getTextContent();
        pdfText += tc.items.map(it => it.str).join(' ') + '\n';
      }
    }
    document.getElementById('fileName').textContent = names.join('、') + '（已讀取 ' + pdfText.length + ' 字）';
    syncAnalyse();
  });
  let consented = false;
  document.getElementById('agreeYes').addEventListener('click', () => { consented = true; document.getElementById('consentState').textContent = '你已同意，保單會交俾 AI 分析。'; syncAnalyse(); });
  document.getElementById('agreeNo').addEventListener('click', () => { consented = false; document.getElementById('consentState').textContent = '你唔同意，咁就唔會上載同分析。'; syncAnalyse(); });
  function syncAnalyse() {
    document.getElementById('analyse').disabled = !(consented && pdfText.length > 80);
  }
  const fmt = n => (n === null || n === undefined) ? '冇／讀唔到' : 'HK$' + Number(n).toLocaleString('en-HK');
  const list = a => (a && a.length) ? '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '<p class="muted">冇</p>';
  document.getElementById('analyse').addEventListener('click', async () => {
    const btn = document.getElementById('analyse'); btn.disabled = true; btn.textContent = '明仔睇緊你份保單…';
    try {
      const r = await fetch('/api/analyse', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        text: pdfText,
        profile: { age: document.getElementById('age').value, income: document.getElementById('income').value, spouseIncome: document.getElementById('spouse').value, otherCover: document.getElementById('other').value, assets: '' }
      }) });
      const d = await r.json();
      if (!d.report) throw new Error('no report');
      const rp = d.report;
      document.getElementById('report').innerHTML =
        '<h3>明仔報告：' + (rp.policy_type || '保單') + '</h3>' +
        '<p>人壽保額<br><span class="num">' + fmt(rp.life_sum) + '</span></p>' +
        '<p>危疾保額<br><span class="num">' + fmt(rp.ci_sum) + '</span></p>' +
        '<p>醫療每年限額<br><span class="num">' + fmt(rp.medical_annual_limit) + '</span></p>' +
        '<p>每年保費 ' + fmt(rp.premium_annual) + '　供款年期 ' + (rp.payment_years ?? '—') + ' 年　現金價值 ' + (rp.cash_value ? '有' : '冇') + '</p>' +
        '<p>人壽缺口 ' + fmt(rp.life_gap) + '　危疾缺口 ' + fmt(rp.ci_gap) + '</p>' +
        '<h3>關鍵風險</h3>' + list(rp.key_risks) +
        '<h3>長處</h3>' + list(rp.strengths) +
        '<h3>短處</h3>' + list(rp.weaknesses) +
        '<h3>適合邊類人</h3><p>' + (rp.suitable || '') + '</p>' +
        '<h3>明仔總結</h3><p>' + (rp.summary || '') + '</p>' +
        '<p class="muted">以上由 AI 讀取保單文字生成，可能出錯，只供參考，並不構成保險建議。作任何決定前請自行核實並諮詢持牌顧問。</p>';
      document.getElementById('report').style.display = 'block';
    } catch { alert('分析失敗，陣間再試。掃描版 PDF（冇文字）係讀唔到㗎。'); }
    btn.disabled = false; btn.textContent = '開始分析';
  });
</script>
</body>
</html>`;
