[README.md](../../README.md) > [開発環境構築手順](../local-dev.md) > ライブラリ更新

## ライブラリ更新

### アップデート

以下の手順に沿って実行する

```bash
# 新しいバージョンがあるかチェック
ncu
```
```bash
# package.jsonのxxxxのバージョン記載を更新
ncu -u xxxx
```
```bash
# 新しいpackage.jsonのバージョンでインストール
npm install
```

### 脆弱性チェック

```bash
npm audit
```