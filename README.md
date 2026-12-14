# 課程複習筆記網站

發布為私人 Claude artifact（多檔案）。結構：

- `index.html`：網站外殼（側欄目錄、搜尋、複習紀錄、首頁剖面圖）
- `data/catalog.json`：課程 > 章節 > 簡報 目錄。新增簡報時在對應 chapter 的 `decks` 加一筆
- `notes/petrology/*.html`（Petrol 期末講義）、`notes/earth/*.html`（上課講義與實習）：每份簡報的筆記片段，由多個 `<section id="s-...">` 組成，每段一個 `<h2>`

## 新增一份簡報
1. 讀講義 PDF，依 6-1.html 的格式寫 `notes/<course>/<x-y>.html`（一句話總結、各主題段落、關鍵詞中英對照 `table.gloss`、自我測驗 `details.q`；講義頁碼用 `<span class="pg">p.N</span>`）
2. 在 `data/catalog.json` 加入 deck（id 只能用英數與連字號，例如 `petrology-7-1`）
3. 用 publish_files 以 patch 模式重新發布新檔與 catalog.json 到同一個 artifact slug

可用樣式：`.lead` `.keys` `.kw` `.two>.card` `ol.steps(.compact)` `.bars>.bar(.hot)` 搭配 `--w` 百分比、`.seg` `.eq` `.fig>svg` `table.stack` `table.gloss` `.note`

## 公開網站
- GitHub repo：wujingwalter-eng/notes（原名 `-`，已改名），GitHub Pages 由 main 分支根目錄發布
- 網址：https://wujingwalter-eng.github.io/notes/
- 更新流程：改完這個資料夾後，同步複製到 repo 並推上 main；也可同步更新 Claude artifact（slug 40ff437b-f011-4abf-b6c4-855ebc4de96f）
