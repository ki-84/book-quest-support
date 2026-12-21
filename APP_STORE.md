# App Store Connect 申請設定メモ（Book Quest）

- **App Store Connect App ID**：`6850170610`
- **Bundle ID**：`dev.bookquest.app`
- **アプリ名**：`Book Quest - 16bit名作RPG`
- **App Store 製品URL（承認後に公開）**：https://apps.apple.com/jp/app/id6850170610
- **提出状況**：`1.0.0`（Build `1`）を 2026-12-21 19:54 JST に審査提出済み（`WAITING_FOR_REVIEW` / `AFTER_APPROVAL` 承認後自動公開）

| 項目 | 設定URL |
| --- | --- |
| マーケティングURL（日本語） | https://ki-84.github.io/book-quest-support/ |
| サポートURL（日本語） | https://ki-84.github.io/book-quest-support/support/ |
| プライバシーポリシーURL（日本語） | https://ki-84.github.io/book-quest-support/privacy/ |
| 収録作品・出典・ライセンス（アプリ内リンク） | https://ki-84.github.io/book-quest-support/sources/ |

## 価格・課金・配信地域設定

- **アプリの価格**：無料（¥0）
- **アプリ内課金（IAP）**：なし（v1.0 は収録全6作品を完全無料で提供。StoreKit 課金 UI・復元ボタンも表示しません）
- **広告・トラッキング**：なし（App プライバシー回答は「**データ収集なし（Data Not Collected）**」）
- **推奨配信地域（日本向け）**：収録作品のうち『星の王子さま（Le Petit Prince, 1943）』は、日本では著作権保護期間が満了（2005年満了・パブリックドメイン）していますが、フランスや米国等の一部地域では保護期間が残っています。まずは **日本（Japan）限定配信** で申請することを推奨します。

## 申請前チェックリスト

- 公開URL（トップ・サポート・プライバシー・出典）がログイン不要で表示でき、GitHub Issues 問い合わせフォームへ遷移できること。
- アプリ内（書庫フッターおよびシステムメニュー設定タブ）からサポート・プライバシーポリシー・出典ページへアクセスできること。
- App Review 情報の「連絡先情報」には審査連絡用の氏名・電話番号・メールアドレスを入力すること（Webサイトへ個人メールを掲載する必要はありません）。
- App Store 公開後に製品URLが確定したら、`docs/index.html` の App Store CTA ボタン URL を製品URLへ差し替えてください。

## App Review 審査メモ記載例

- ログイン・アカウント作成不要で即座に全6作品（第1巻『フランケンシュタイン』〜第6巻『海底二万里』）を最初から最後まで無料でプレイできます。
- 選択肢や複雑な移動操作を省いた「読む 16-bit シネマティック名作RPG」です。画面タップまたは下部「AUTO」ボタンで進行し、演出中（`◆ 演出中…` 表示中）は演出が崩れないよう一時的にタップ送りをロックします。
- 各作品のタイトル画面またはメニューから「章セレクト」「しおり（セーブ3枠）」「図鑑・原作の書（日英対訳・原文アーカイブ）」を利用できます。
- すべてのドット絵・BGM・効果音・原作テキストアーカイブはアプリ内に完全オフライン同梱しています。外部通信・広告・解析SDK・アプリ内課金はありません。
- 収録原作6作品はいずれも日本国内で著作権保護期間が満了したパブリックドメイン作品であり、Standard Ebooks（CC0 1.0）・Project Gutenberg・Project Gutenberg Australia を底本とした独自翻案／日本語訳を使用しています。BGM は商用利用可能なフリー音源「こんとどぅふぇ HiLi（Conte de Fées）」、フォントは SIL OFL 1.1 の「DotGothic16」を使用しており、帰属は公式サイト `/sources/` に明記しています。
