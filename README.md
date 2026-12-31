# Bob Yu-Zhen Huang的個人部落格開發計畫
- URL：[https://bobyzh.pages.dev/blog/](https://bobyzh.pages.dev/blog/)

個人功能修改：
- (WIP)

---

## 入門套件：Astro 

```sh
npm create astro@latest -- --template blog
```

功能：

- ✅ 極簡樣式（改成你自己的風格！）
- ✅ 100/100 Lighthouse 效能
- ✅ 對 SEO 友善，支援 canonical URL 與 Open Graph 資料
- ✅ 支援 Sitemap
- ✅ 支援 RSS Feed
- ✅ 支援 Markdown 與 MDX

## 🚀 專案結構

在這個 Astro 專案中，你會看到以下資料夾與檔案：

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

Astro 會在 `src/pages/` 目錄中尋找 `.astro` 或 `.md` 檔案。每個頁面會依檔名公開為對應的路由。

`src/components/` 沒有什麼特別之處，但習慣把任何 Astro/React/Vue/Svelte/Preact 元件放在這裡。

`src/content/` 目錄包含相關 Markdown 與 MDX 文件的「集合」（collections）。使用 `getCollection()` 從 `src/content/blog/` 取得文章，並可選擇以 schema 對 frontmatter 進行型別檢查。詳情請參閱 [Astro 的 Content Collections 文件](https://docs.astro.build/en/guides/content-collections/)。

圖片等靜態資源可以放在 `public/` 目錄。

## 🧞 指令

所有指令都從專案根目錄、在終端機中執行：

| 指令                      | 動作                                             |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | 安裝相依套件                                     |
| `npm run dev`             | 在 `localhost:4321` 啟動本機開發伺服器           |
| `npm run build`           | 將正式網站建置到 `./dist/`                       |
| `npm run preview`         | 部署前在本機預覽建置結果                         |
| `npm run astro ...`       | 執行 CLI 指令，例如 `astro add`、`astro check`   |
| `npm run astro -- --help` | 取得 Astro CLI 的使用說明                        |

## 👀 想了解更多？

請參閱 [文件](https://docs.astro.build)，或加入 [Discord 伺服器](https://astro.build/chat)。

## 致謝

此主題以優秀的 [Bear Blog](https://github.com/HermanMartinus/bearblog/) 為基礎。
