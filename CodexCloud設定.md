# 關機後，用 iPhone 更新網站

本專案已放在 [GitHub](https://github.com/ateam1316-cpu/south-island-english)。雲端編輯程式碼與 Cloudflare 自動部署是兩個分開的設定；這份文件不代表環境已發布或站台已上線。

## 建立專用 Codex Cloud 環境

請在同一個 ChatGPT 帳號與工作區操作：

1. 到 Settings → Codex Cloud → Environments → Create environment，或新任務的 Work in → Cloud → Create environment。
2. 選取 `ateam1316-cpu/south-island-english`，環境命名 `south-island-english`。需要授權時，到 [GitHub Connector 設定](https://github.com/apps/chatgpt-codex-connector/installations/select_target)只選這個儲存庫。
3. 在環境準備對話貼上下方指令。不要放入 Cloudflare Token，也不需購買雲端主機、套件或額外 API。

```text
請準備 ateam1316-cpu/south-island-english 的 Codex Cloud 環境。
先讀取儲存庫根目錄的 AGENTS.md。
使用現有 Node.js 24 LTS；最低需要 Node.js 20。
執行 node scripts/cloud-setup.cjs，這個靜態網站沒有 npm 安裝或編譯步驟。
如需畫面預覽，使用 node scripts/preview.cjs，設定 HTTP 預覽連接埠 3000。
僅需這個 GitHub 儲存庫的讀寫權限；Cloudflare 憑證留在 GitHub Secrets。
不要開通付費服務、額外購買額度或控制我的本機桌面。
請準備並檢查環境，回報結果；尚未發布環境前不要宣稱已完成。
```

4. 確認檢查成功、環境使用者為 Only me；按 Publish（或 Save for future chats），等到 Environment published 出現。
5. 在 iPhone 的 ChatGPT App → Codex 選 Cloud 及此環境。不要選 Remote／本機電腦。啟動一個新雲端任務確認能讀取 README 和執行檢查。

## 在手機下達網站更新指令

例如：

```text
請在 south-island-english 專案加入「轉機時確認行李是否直掛」的單字與例句，
保留手機本機朗讀、慢速與重播，執行 AGENTS.md 的檢查。
請把這次網站變更提交並推送至 main，讓既有 GitHub Actions 自動部署，
完成後回報提交與部署結果。不要開通付費服務。
```

若使用 PR，必須合併至 `main` 後才會觸發部署。只修改文件不會部署。雲端任務是否能推送仍取決於環境的 GitHub 權限。

## Cloudflare 的一次性憑證

GitHub 已有 `CLOUDFLARE_ACCOUNT_ID`。請自行在 Cloudflare 建立僅包含指定帳號之 **Cloudflare Pages → Edit** 的 Token，存入 [GitHub Secrets](https://github.com/ateam1316-cpu/south-island-english/settings/secrets/actions)，名稱 `CLOUDFLARE_API_TOKEN`。不需把 Token 交給雲端編碼環境或貼到聊天。

Cloudflare Token 與部署專案變數已設定，首次 Actions 部署成功，正式網址為 https://south-island-english.pages.dev 。自動部署使用 Direct Upload，不啟用 Cloudflare Git 建置。Codex Cloud 專用環境的建立與發布仍待確認。

Codex Cloud 使用現有 ChatGPT 方案與用量，遇到升級、購買額度或付款提示時停止；不會因為發布環境就承諾無限免費運算。網站與 Actions 仍採免費靜態託管及公開儲存庫標準執行器。
