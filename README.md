# Book Quest — 公式PR・サポートサイト

iOSアプリ **「Book Quest（ブック・クエスト）」** の公式プロモーションページ（LP）、サポート・お問い合わせ、プライバシーポリシー、収録作品・素材ライセンス一覧を公開する静的サイトです。

全6作品（『フランケンシュタイン』『星の王子さま』『タイム・マシン』『R.U.R.〈ロボット〉』『不思議の国のアリス』『海底二万里』）を **完全無料・広告なし・課金なし・完全オフライン** で収録しています。

## GitHub Pages 公開URL（公開元：`main` ブランチ `/docs`）

| App Store Connect 項目 | 公開URL |
| --- | --- |
| **マーケティングURL（PRページ）** | https://ki-84.github.io/book-quest-support/ |
| **サポートURL** | https://ki-84.github.io/book-quest-support/support/ |
| **プライバシーポリシーURL** | https://ki-84.github.io/book-quest-support/privacy/ |
| **収録作品・出典・ライセンス** | https://ki-84.github.io/book-quest-support/sources/ |

## ローカル確認＆整合性チェック

外部パッケージ不要（Python 3 標準ライブラリのみ）でリンク切れ・画像存在・メタ情報を検証できます。

```sh
python3 scripts/check_site.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

ブラウザで `http://127.0.0.1:8765/` を開いて PC・スマホ表示を確認できます。

## GitHub Pages の有効化手順（初回のみ）

1. GitHub リポジトリ（`https://github.com/ki-84/book-quest-support`）の **Settings → Pages** を開く
2. **Source** を `Deploy from a branch`、**Branch** を `main` / `/docs` に設定して **Save**
3. 1〜2分後に `https://ki-84.github.io/book-quest-support/` が公開されます
