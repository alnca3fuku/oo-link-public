
# OO Link

## 概要

### アプリケーション名
OO Link

### 説明  
自分のアイデアをノートに残しながらAIを活用してそれらを紐づけていくためのツールです。

## プロジェクト構成
[プロジェクト構成](./docs/architecture.md) を参照

アーキテクチャ及び各ディレクトリやファイル（クラス・関数など）の責任範囲について記載しています。  
必要に応じて、実装前に参照してください。

## 開発環境構築手順
[開発環境構築手順](./docs/local-dev.md) を参照

## ローカルでのプロダクションビルド/起動
[ローカルでのプロダクションビルド/起動](./docs/local-production-build.md) を参照

## 本番・開発環境へのデプロイ
[デプロイ](./docs/deploy.md) を参照

## よく使うコマンド

### ライブラリ更新系
[ライブラリ更新](./docs/local-dev/lib-update.md) を参照

### コード整形
```bash
npm run lint
```

### 型ファイルの更新
```bash
npm run gen:types
```

### Supabaseログイン&リモート接続
```bash
npm run db:linked:login
```