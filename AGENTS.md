## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Git 提交規範

人類貢獻者與 AI 代理（含 Cursor cloud agents）的 commit 與 Pull Request 標題，一律使用 [Conventional Commits](https://www.conventionalcommits.org/)。

格式：`<type>(<optional scope>): <subject>`

- **允許的 type**：`feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`build`、`ci`、`chore`、`revert`
- **scope** 可省略，用來標示影響範圍，例如 `footer`、`config`、`agents`
- **subject** 使用簡短祈使句，說明這次變更做了什麼
- 每個 commit 只包含一個邏輯變更
- PR 標題同樣遵循此格式

範例：

- `fix(footer): compute copyright year in Asia/Taipei timezone`
- `fix(config): set site URL to bobyzh.pages.dev`
- `docs: translate README.md to Traditional Chinese`

GitHub 產生的合併訊息（例如 `Merge pull request #1 from ...`）不套用此格式。CI 會以 commitlint 檢查 PR 內的 commit 與 PR 標題。
