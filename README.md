# 普通のカレンダー (Normal Calendar)

普通の月次カレンダーアプリケーションです。日本の祝日、土曜日、日曜日を色分けして表示します。

## 機能

- 月単位でカレンダーを表示
- 日本の祝日を自動検出
- 土曜日と日曜日を色分け表示
- カレンダーの列数を選択可能（1〜6列）
- 過去・未来の任意の期間を表示可能
- スクリーンショット共有に最適化されたレイアウト

## 技術スタック

- **TypeScript** - 型安全なJavaScript
- **React** - UIライブラリ
- **Tailwind CSS** - ユーティリティファーストCSSフレームワーク
- **Vite** - 高速ビルドツール
- **Vitest** - テストフレームワーク
- **japanese-holidays** - 日本の祝日判定ライブラリ

## 開発環境のセットアップ

### 必要条件

- Node.js 18以上
- npm

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173 を開きます。

### テストの実行

```bash
npm test
```

テストUIを起動する場合：

```bash
npm run test:ui
```

### ビルド

```bash
npm run build
```

ビルドされたファイルは `dist` ディレクトリに出力されます。

## CloudFlare Pagesへのデプロイ

### 方法1: GitHubと連携（推奨）

1. このリポジトリをGitHubにプッシュ
2. [CloudFlare Dashboard](https://dash.cloudflare.com/) にログイン
3. "Pages" → "Create a project" をクリック
4. GitHubリポジトリを選択
5. ビルド設定を以下のように入力：
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `acme/normal-calendar` (モノレポの場合)
6. "Save and Deploy" をクリック

### 方法2: Wranglerを使用（CLI）

```bash
# Wranglerのインストール（初回のみ）
npm install -g wrangler

# ログイン
wrangler login

# デプロイ
npm run build
wrangler pages deploy dist
```

## プロジェクト構造

```
.
├── src/
│   ├── components/          # Reactコンポーネント
│   │   ├── Calendar.tsx     # 単一カレンダーコンポーネント
│   │   ├── CalendarGrid.tsx # グリッドレイアウト
│   │   ├── Header.tsx       # ヘッダー
│   │   ├── Footer.tsx       # フッター
│   │   └── OptionsForm.tsx  # ユーザーオプションフォーム
│   ├── lib/                 # ロジック・ユーティリティ
│   │   ├── calendar.ts      # カレンダー計算ロジック
│   │   ├── holidays.ts      # 祝日判定ロジック
│   │   └── types.ts         # TypeScript型定義
│   ├── tests/               # テストファイル
│   │   ├── calendar.test.ts
│   │   └── holidays.test.ts
│   ├── App.tsx              # メインアプリケーション
│   ├── main.tsx             # エントリーポイント
│   └── index.css            # グローバルスタイル
├── dist/                    # ビルド出力（gitignore済み）
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## 使い方

1. **開始年月の設定**: 表示を開始する年と月を選択
2. **表示月数の設定**: 連続して表示する月数を入力（1〜24ヶ月）
3. **列数の設定**: カレンダーを何列で表示するかを選択（1〜6列）
4. **クイック設定ボタン**: よく使う設定を素早く適用

カレンダーが更新され、選択した設定で表示されます。スクリーンショットを撮影して共有することができます。

## ライセンス

MIT
