# 南島・十分鐘

手機優先的紐西蘭南島自駕英文學習網站，使用原生 HTML、CSS 與 JavaScript。

- 90 天課程包含 72 天新課、12 天週複習與 6 天總演練。每日 8 個詞、3 篇聽力與 1 篇閱讀，共 720 張情境詞卡（559 個不同詞項，含複習）、270 篇聽力和 720 題。複習沿用原單字紀錄。
- 閱讀兩題全對後會儲存該日進度。首頁接續最早未完成的課程。聽力各篇可獨立重練，分數不寫入備份。
- 單字、例句與課文支援手機本機英語朗讀，提供 0.75×、1×、1.1×、1.25×、重播與停止，並記住速度選擇。
- 僅使用瀏覽器明確標記為本機的英語音色，不呼叫付費語音 API。
- 收藏、簡易複習與進度保存在此瀏覽器，可匯出及合併備份。

網站已上線：[南島・十分鐘](https://south-island-english.pages.dev)。iPhone 請用 Safari 開啟。離線網頁功能與 iPhone 實機語音驗收仍待完成。

[iPhone 朗讀使用說明](iPhone朗讀使用說明.md) · [GitHub 與 Cloudflare 設定步驟](GitHub與Cloudflare部署說明.md)

Cloudflare 部署憑證已設定，首次 Actions 部署成功。關機後要從手機修改網站，仍需依 [Codex Cloud 設定](CodexCloud設定.md) 建立及發布專用雲端環境；儲存庫已備妥跨平台檢查指令與 `AGENTS.md`。

## 自動部署

`main` 的網站檔案變更 → GitHub Actions 檢查 → Wrangler 直接上傳 `site/` → Cloudflare Pages。

Cloudflare 不連接 Git 儲存庫，不執行 Cloudflare Git 建置。第一次部署會在指定帳號建立尚不存在的 Direct Upload 專案。每次上傳仍有部署紀錄，並受平台 API、檔案及專案限制。

GitHub 需設定兩個 Secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`，以及一個 Variable：`CLOUDFLARE_PAGES_PROJECT`。變數尚未設定時部署工作保持停用。設定完成後可在 Actions 頁手動執行，之後網站程式碼更新會自動部署。

使用公開儲存庫與標準 Ubuntu 執行器，不使用付費的大型執行器，不建立 Actions artifacts 或快取，也沒有排程。只有 `main` 的 `site/`、部署流程或部署檢查程式變更會觸發；修改說明文件不觸發部署。若儲存庫改為私有，部署工作會停止，以免超過私有儲存庫的免費額度。

## 本機檢查

```text
node scripts/check-site.cjs
node --test scripts/cloudflare-preflight.test.cjs
```

`scripts/verify.cjs` 與 `scripts/verify-speech.cjs` 使用開發環境內附的 Playwright 與 Windows Chrome，驗證畫面、答題、進度、備份及語音流程。語音採受控模擬，不代表已在實體 iPhone 試聽；這些瀏覽器測試不會在自動部署時安裝或執行。

`site/` 是唯一部署目錄。生成的 ZIP、畫面、測試備份、個人規劃筆記與本機工具不加入 Git。
