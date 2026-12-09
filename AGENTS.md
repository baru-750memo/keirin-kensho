<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 競輪検証の実行・公開ルール（2026-12-09）
- 記事制作・改稿・公開の依頼を受けたら、返事だけで終了せず、最初にツールを呼び出す。
- 実際に一次資料を調査し、証拠画像を確認して記事を編集し、最新本番との差分・ビルド・表示を確認する。承認済みの競輪サイトはGitHub反映・Vercel公開・実URL確認まで進める。競艇サイトには触れない。
- ブラウザ操作と競輪サイトへの通常の公開はユーザー承認済み。障害は診断して再試行し、確認できない事実を記事にしない。具体的な障害で続行できないときのみ実行済み・未完了・理由を報告する。
- 公開完了は実URLで変更と画像の反映を確認した場合だけ。必要なSearch Consoleの登録リクエストも実行し、受付結果を確認する。
