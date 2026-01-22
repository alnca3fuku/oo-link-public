[README.md](../README.md) > ローカルでのプロダクションビルド/起動

## ローカルでのプロダクションビルド/起動

デプロイ検証や本番同等の挙動を確認したい場合
```bash
# ビルド
npm run build
# 起動
npm run start
```
- `npm run build`: 本番ビルドを作成
- `npm run start`: 本番ビルドを起動（デフォルトで `http://localhost:3000`）