# 保單明 — 自己伺服器部署版

呢個版本可以成個搬去你自己嘅伺服器公開俾人用。前面係用戶見到嘅頁，後面 `server.js` 收住 DeepSeek API key，代用戶問 AI，條 key 永遠唔會出現喺用戶部機。

## 入面有咩

- `server.js` — 後端（Node.js，零依賴套件，Node 18 或以上就得）
  - `POST /api/roast` — 明仔鬧人，逐條問題傳去 DeepSeek 真生成
  - `POST /api/analyse` — 保單分析，PDF 文字加用戶資料傳去 DeepSeek 出報告
  - `GET /api/health` — 檢查伺服器同 key 有冇 set 好
- `page.js` — 前端頁面（黑白紅設計、明仔、上載同意書、免責）
- `public/assets/` — 明仔 icon 同角色圖
- `.env.example` — 環境變數範本

## 點樣行（本機試）

```bash
cp .env.example .env   # 入面填返你條 DeepSeek API key
node server.js
# 開 http://localhost:3000
```

## 部署選擇（任揀一個）

1. **Render / Railway（最簡單，唔使識伺服器）**
   - 將成個資料夾放上 GitHub，喺 Render 開 Web Service，Build Command 留空，Start Command 填 `node server.js`
   - 喺平台嘅 Environment 設定加 `DEEPSEEK_API_KEY`
   - 免費版會瞓覺（冇人用一陣會停，第一次開慢幾秒），付費版大約 US$7/月起長開

2. **VPS（自己租部機，最自由）**
   - 租最平嗰種（大約 HK$40–80/月）都夠行，裝 Node.js 18+
   - 將資料夾傳上去，set 好 `.env`，用 `pm2 start server.js` 長行，再用 Nginx 或 Caddy 反向代理加 HTTPS

3. **自己部電腦長開** — 只適合試，唔好正式用。

## 成本

- 伺服器：免費版 $0 起，長開大約 HK$40–150/月
- 域名：大約 HK$80–100/年（可選，冇域名都可以用平台俾嘅網址）
- DeepSeek：每次鬧人大約 HK$0.002，每次保單分析大約 HK$0.01–0.03（視乎保單長度）

## 上線前要知

- **私隱**：用戶保單會經你伺服器傳去 DeepSeek（伺服器喺中國內地）。頁面已經有同意書同私隱提示，用戶㩒同意先上載到。正式收錢營運之前，建議搵律師睇一次私隱政策同免責條款。
- **準確度**：AI 分析可能出錯，頁面同報告已經寫明只供參考、唔係專業建議。上線前建議用真保單（遮住個人資料）再做一輪測試。
- **掃描版 PDF**（冇文字層）讀唔到，頁面會提示分析失敗。
- **保安**：條 key 只放伺服器 `.env`，唔好放上 GitHub，唔好寫入任何前端檔案。
