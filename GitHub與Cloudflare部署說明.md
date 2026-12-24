# GitHub 與 Cloudflare 免費自動部署

程式碼儲存庫：[ateam1316-cpu/south-island-english](https://github.com/ateam1316-cpu/south-island-english)。

流程：GitHub Actions 標準 Ubuntu 執行器檢查及上傳 → Cloudflare Pages Direct Upload。不連接 Cloudflare Git、不執行 Cloudflare Git 建置；網站沒有編譯步驟，朗讀也不使用付費 API。

**一次性設定（約 5–10 分鐘）**

1. 登入 [Cloudflare](https://dash.cloudflare.com/)，選擇要放置網站的帳號。使用免費方案，不購買網域或開通付費 Workers。帳號 ID 是帳號頁網址 `dash.cloudflare.com/帳號ID/...` 中的 32 字元識別碼，也可在帳號資訊區複製；不需要註冊網域才能取得。
2. 前往 [API Tokens](https://dash.cloudflare.com/profile/api-tokens)，建立 Custom Token。名稱可填 `south-island-english-deploy`；權限選 **Account → Cloudflare Pages → Edit**，Account Resources 只包含這個帳號。使用 Pages 專用 Token，不使用 Global API Key。在自己的瀏覽器複製並設定，不要貼到聊天、程式碼、README 或一般 Variable。
3. 到 GitHub 儲存庫的 [Settings → Secrets and variables → Actions → Secrets](https://github.com/ateam1316-cpu/south-island-english/settings/secrets/actions)，新增：

   | Secret 名稱 | 值 |
   |---|---|
   | `CLOUDFLARE_API_TOKEN` | 剛建立的 Pages Edit Token |
   | `CLOUDFLARE_ACCOUNT_ID` | 你的 Cloudflare 帳號 ID |

4. 兩個 Secrets 都儲存後，到 [Variables](https://github.com/ateam1316-cpu/south-island-english/settings/variables/actions)，新增 Repository Variable：`CLOUDFLARE_PAGES_PROJECT`，值填 `south-island-english`。若同名 Pages 專案已存在，必須確認它是供此網站使用的 Direct Upload 專案；也可以填新名稱，例如 `south-island-english-study`。
5. 到 [Actions](https://github.com/ateam1316-cpu/south-island-english/actions)，選 **Deploy static site to Cloudflare Pages → Run workflow → main → Run workflow**。專案不存在時流程會建立 Direct Upload 專案，再上傳 `site/`。已存在時先確認沒有連接 Git，並使用其正式環境分支。Token 權限不足、名稱或帳號有誤時會停止，不會開通付費產品。
6. 成功後在該次 Actions 的 Summary／production Environment 取得實際 `https://...pages.dev` 網址。專案名稱可能因平台衝突加上後綴，以部署結果為準。
7. 用 iPhone Safari 開啟網址 → 單字 → 選本機英語音色 → 測試單字、例句、慢速、重播與停止。如無本機音色，依網站說明到 iPhone 設定下載英語音色後重新偵測。

**之後更新程式碼**

推送／合併網站更新至 `main` 後，Actions 自動檢查及上傳。不需再手動打 ZIP、不需 Cloudflare GitHub App 或 Cloudflare 建置指令。修改 README 等說明文件不部署；如需強制重傳，可手動 Run workflow。

**零費用與建置次數的範圍**

- 公開儲存庫使用標準執行器，依 GitHub 現行政策執行時間免費；流程沒有付費大型執行器、artifacts、快取或排程。儲存庫改為私有時，本流程會停用。[GitHub Actions 費用](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- Direct Upload 上傳現成檔案，避開 Cloudflare Git CI 建置。本專案不連接 Cloudflare Git 整合。官方亦說明停用 Git 自動部署後可改用 Wrangler，避免每次 push 觸發建置。[Direct Upload CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)、[避免 Git 自動建置](https://developers.cloudflare.com/pages/configuration/git-integration/)
- 上傳仍會建立部署紀錄及呼叫 Cloudflare API，受請求速率、檔案與專案限制。第一次正式驗收請比較部署前後 Cloudflare 建置用量，確認沒有新增 Git 建置次數。[Pages 平台限制](https://developers.cloudflare.com/pages/platform/limits/)
- 免費 `pages.dev` 網址即可供 iPhone 開啟。無須付費網域、R2、資料庫、雲端語音或付費 Worker。原有上網費不包含在網站服務費中。
- 同名 Cloudflare 專案若已連接 Git，流程會拒絕部署。請改填新的 Direct Upload 專案名稱，不要刪除或改動其他站台。

**登入與授權**

GitHub 登入由 GitHub CLI／自己的瀏覽器處理。如推送 `.github/workflows/` 時 GitHub 要求 `workflow` 權限，需在 GitHub 授權頁完成授權，或由你手動把工作流程檔上傳到儲存庫。密碼、驗證碼和 Cloudflare Token 不需傳給助手。Cloudflare Token 過期或撤銷時，更新 GitHub Secret 即可。

Actions 成功、正式網址可開啟且 iPhone 完成操作確認之後，才標記為完成部署與 iPhone 實機驗收。
