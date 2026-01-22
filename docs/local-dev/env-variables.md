[README.md](../../README.md) > [開発環境構築手順](../local-dev.md) > 環境変数

## 環境変数の説明と取得方法
- `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_API_BASE_URL`:  
本アプリの外部/内部ベースURL。ローカルは `http://localhost:3000`。
- `NEXT_PUBLIC_SUPABASE_URL`:  
SupabaseプロジェクトのURL。Supabase Studioの「Project Overview > connect > App Frameworks > Next.js」で確認可能。
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`:  
Supabaseの接続キー（外部公開用）。Supabase Studioの「Project Overview > connect > App Frameworks > Next.js」で確認可能。ローカル環境であれば「npm run db:local:start」実行時にコンソールに表示される「Authentication Keys > Publishable」を参照。
- `DATABASE_URL`:  
PrismaでDB接続するためのURL。Supabase Studioの「Connect」から確認可能。ローカル環境の場合「DATABASE_URL="postgresql://postgres:\[password\]@localhost:54322/postgres"」。
- `ALLOWED_EMAILS`:  
サインアップ可能なメールアドレス一覧。カンマ区切りで複数指定が可能。
- `OPENAI_API_KEY`:  
OpenAIのAPIキー。OpenAIアカウントのダッシュボードから取得。
- `GOOGLE_API_KEY`:  
Google AI Studio（Gemini）のAPIキー。Google AI Studioから取得。
- `TAVILY_API_KEY`:  
Tavily（Web検索サービス）のAPIキー。Tavilyアカウントのダッシュボードから取得。
- `DOCUMENT_INTELLIGENCE_API_KEY`:  
Azure Document IntelligenceのAPIキー
- `DOCUMENT_INTELLIGENCE_ENDPOINT`:  
Azure Document IntelligenceのAPIエンドポイントURL