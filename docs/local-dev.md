[README.md](../README.md) > 開発環境構築手順

## 開発環境構築手順

### 1. リポジトリ（またはワークスペース）のクローン・移動
Githubからリポジトリをクローン
```bash
cd /path/to/env-dir
# or github:alnca3fuku/oo-link.git
git clone git@github.com:alnca3fuku/oo-link.git
```

既にローカルにクローン済みの場合は該当ディレクトリへ移動
```bash
cd ./oo-link
```

### 2. 環境変数の設定  
`.env.example`をコピーし、プロジェクトルートに `.env` を作成  
必要に応じて [環境変数](./local-dev/env-variables.md) を設定する

### 3. ライブラリインストール
```bash
npm install
```

### 4. supabase環境設定

1. ローカル開発用DBの起動
```bash
# 初回起動時はDockerイメージ取得のため時間がかかります
npm run db:local:start
```

2. マイグレーションの実行（スキップ可能）
```bash
# マイグレーションファイルが追加されている場合

npm run db:migrate -- --local
```

```bash
# 新規にデータベースを構築する場合
npm run db:local:reset
```

### 5. Supabase & Prisma 型定義の生成
```bash
npm run gen:types
```

### 5. 開発環境の実行
```bash
# Ctrl + C 押下で終了
npm run dev
```

### 6. ブラウザアクセスの確認  

下記リンクにアクセスできることを確認  
- OO LINK  
http://localhost:3000

- Supabase Dashboard (local)  
http://localhost:54323

### 終了時

ローカル開発用DBの終了
```bash
npm run db:local:stop
```