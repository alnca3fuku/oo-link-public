[README.md](../README.md) > プロジェクト構成

## クリーンアーキテクチャ in Next.js

このドキュメントでは、現在のNext.jsプロジェクトをクリーンアーキテクチャにリファクタリングするための基本方針とディレクトリ構成を定義します。

### 1. 基本方針

クリーンアーキテクチャは、関心の分離を徹底し、ビジネスロジックをフレームワークから独立させることを目的とします。以下の4つの主要なレイヤーを導入します。

1.  **Domain Layer (ドメイン層)**: ビジネスの中核となるルール・エンティティを定義します。他のどのレイヤーにも依存しない、プレーンなTypeScriptで記述します。
2.  **Usecase Layer (ユースケース層)**: アプリケーション固有のビジネスロジックを実装します。ドメイン層を操作し、アプリケーションのユースケースを実現します。
3.  **Interface Adapters Layer (インターフェースアダプター層)**: 外部の都合の良い形式と、ドメイン・ユースケース層の都合の良い形式とを相互に変換する責務を持ちます。このプロジェクトでは `Presentation` と `Infrastructure` に分かれます。
4.  **Frameworks & Drivers Layer (フレームワーク＆ドライバー層)**: Next.js, React, Prisma, 外部APIなど、具体的な技術要素です。最も外側のレイヤーに位置します。

#### 依存性のルール

依存関係は常に外側のレイヤーから内側のレイヤーに向かいます。つまり、 **Domain層は何も知らず、Usecase層はDomain層のみを知っています**。このルールにより、ビジネスロジックがUIやデータベースの実装から切り離され、テスト容易性や再利用性が向上します。

#### featuresブランチの取り扱い

特定のドメイン・機能に関係するコンポーネント群は各 `src/features/{feature}` ブランチに配置します。  
各ブランチは互いに依存しないよう実装することで、改修に伴う影響範囲を限定し、修正間のコンフリクトが発生する危険性を低減します。  
複数ブランチで汎用的に使用する関数・UIコンポーネントは `src` 以下の各ディレクトリに配置します。

### 2. ディレクトリ構成

上記の方針に基づき、プロジェクトルートに `src` ディレクトリを作成し、以下のような構成とします。

```
.
├── src/
│   ├── app/                      # Frameworks: Next.js App Router (Views)
│   ├── components/               # Frameworks: React Components (Views) | ドメインに依存しないUIコンポーネント
│   │
│   ├── features/{feature}        # 特定のドメイン・機能に関係するコンポーネント
│   │   ├── domain/
│   │   │   ├── models/           # Domain Models (エンティティ、例: User, Note)
│   │   │   └── repositories/     # Repositoryのインターフェース定義 (例: INoteRepository)
│   │   │
│   │   ├── usecases/             # {feature}に関するユースケース
│   │   │   └── factories/        # SSR時のusecaseインスタンス化ファクトリ
│   │   │
│   │   ├── presentation/
│   │   │   ├── components/       # ドメインに依存するUIコンポーネント
│   │   │   ├── controllers/      # Server ActionsやAPI Route Handlers
│   │   │   ├── hooks/            # UIロジックを持つカスタムフック (例: useNoteForm)
│   │   │   └── utils/            # フロントエンドからAPIを呼び出すクライアントなど
│   │   │
│   │   └── infrastructure/
│   │       └── repositories/     # データソースの実装 (Repositoryの実装)
│   │
│   ├── infrastructure/
│   │   ├── data/                 # データソースの実装 (Supabaseの認証ユーザー取得など)
│   │   ├── db/                   # データソースの実装 (Prisma Clientの実装)
│   │   ├── services/             # 外部サービス連携 (例: Azure AI, 認証サービス)
│   │   └── logger/               # ロガーの実装
│   │
│   ├── constants/                # 横断的な定数
│   ├── lib/                      # ライブラリの処理や標準処理を共通化したコード
│   └── utils/                    # 横断的な汎用関数
│
├── prisma/                       # Prismaのスキーマやマイグレーションファイル
├── supabase/                     # Supabaseのスキーマやマイグレーションファイル
├── AGENTS.md                     # コーディングエージェントへの指示書ファイル
├── package.json
└── tsconfig.json
```

#### 実装方針

- 各 `features/{feature}/domain/models/` では原則 `index.ts` のみを作成し、featureに関するすべてのモデルや型定義を記載する
- 原則、 `2. ディレクトリ構成` 以外のディレクトは作成せず、ファイル配置や実装内容に判断が必要なものは `docs/todos/` に `<todo-name>-todo.md` を作成し、確認観点をリスト化する