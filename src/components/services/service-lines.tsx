import { Fragment } from "react"

// 制作・研修ページの原稿にある改行指定を共通で扱う。
// 「^」と文末は常に改行。それ以外の改行はタブレット以上、「|」は横4列のときだけ。
const joined = /([\p{Script=Katakana}\p{Script=Han}ー]+(?:・[\p{Script=Katakana}\p{Script=Han}ー]+)+)/u

export function ServiceLines({ text }: { text: string }) {
  const marked = text.replace(/(。\}?)\n/g, "$1^")
  return marked.split(/(\n|\||\^|\{[^}]*\})/).map((part, i) => {
    if (!part) return null
    if (part === "^") return <br key={i} />
    if (part === "|") return <br key={i} className="hidden xl:block" />
    if (part === "\n") return <br key={i} className="hidden md:block" />
    // まとまりが列より長いときだけ、語句の内側でも折り返す。
    if (part.startsWith("{")) {
      return (
        <Fragment key={i}>
          <span className="inline-block max-w-full text-balance">{part.slice(1, -1)}</span>
          <wbr />
        </Fragment>
      )
    }
    return part.split(joined).map((word, j) => j % 2
      ? <span key={`${i}-${j}`} className="inline-block max-w-full text-balance">{word}</span>
      : word)
  })
}
