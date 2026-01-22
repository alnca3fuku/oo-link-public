import Link from "next/link"

export default function HomePage() {
  return (
    <div className="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-1 p-2">
      <div className="p-4">
        <div className="h-full bg-card text-card-foreground rounded shadow p-6 transition-colors duration-200">
          <h2 className="text-2xl font-semibold mb-2 text-current">OO Linkへようこそ</h2>
          <p className="text-current">OO Linkはあなたのアイデアをまとめ、繋げ、拡張するためのノートアプリです。</p>
          <p className="text-current">使い方はあなた次第。日常のメモとして、アイデアの保管場所として、あるいは思索を広げるためのツールとして、自由に使うことができます。</p>
        </div>
      </div>
      <div className="p-4">
        <div className="h-full bg-card text-card-foreground rounded shadow p-6 transition-colors duration-200">
          <h2 className="text-2xl font-semibold mb-2 text-current">チャット</h2>
          <p className="text-current">まずは <Link
            href={"/oo-link/chat"}
            className="text-link hover:underline"
          >
            チャット
          </Link> から始めましょう。</p>
          <p>好きなAIモデルを選んで自由に質問してみてください。</p>
          <p>事前に回答者の性格や口調がカスタマイズされたミニアプリもあります。自身で難しいプロンプトを毎回入力する必要はなく、プリセットされた状態で気軽に会話を楽しむことが可能です。</p>
        </div>
      </div>
      <div className="p-4">
        <div className="h-full bg-card text-card-foreground rounded shadow p-6 transition-colors duration-200">
          <h2 className="text-2xl font-semibold mb-2 text-current">ノート</h2>
          <p className="text-current">簡単なメモを残したいときは <Link
            href={"/oo-link/note"}
            className="text-link hover:underline"
          >
            ノート
          </Link> を活用しましょう。</p>
          <p>画像やPDFファイルをアップロードして文章を抽出することも可能です。</p>
        </div>
      </div>
    </div>
  )
}
