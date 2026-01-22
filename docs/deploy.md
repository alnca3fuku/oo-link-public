[README.md](../README.md) > デプロイ

## デプロイ

Vercelへのソースコードの反映はgithubの各ブランチ更新時に自動で行われる。  
SupabaseのDBテーブル・カラム更新がある場合はSupabase CLIを使用する。

### ソースコードのデプロイ

- developブランチへマージ: 開発環境へデプロイ
- mainブランチへマージ: 本番環境へデプロイ

### DB更新がある & ローカル環境から更新を実施する場合

1. Supabaseログイン&リモート接続
```bash
# コマンド実行後:
# login: (1) キー押下、(2) ブラウザでコードコピー、(3) コンソールにペースト
# link: プロジェクト選択（1つしかないためそのままEnter押下）
npm run db:linked:login
```

2. Supabaseのマイグレーション反映

事前にローカル環境でマイグレーションファイルが作成されていること
```bash
npx supabase db push --linked
```