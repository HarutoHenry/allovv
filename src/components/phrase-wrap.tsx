import { Children, isValidElement, type ReactNode } from "react"

/** 直下の <wbr /> で区切った語句は、列に収まる限り一緒に送る。 */
export function CopyLine({ children }: { children: ReactNode }) {
  if (Array.isArray(children)) {
    const phrases: ReactNode[][] = [[]]
    Children.forEach(children, child => {
      if (isValidElement(child) && child.type === "wbr") phrases.push([])
      else phrases[phrases.length - 1].push(child)
    })
    if (phrases.length > 1) {
      return (
        <span className="jp-line jp-phrases">
          {phrases.map((phrase, i) => <span key={i}>{phrase}</span>)}
        </span>
      )
    }
  }
  return <span className="jp-line">{children}</span>
}

/** 句点が引用・括弧の中にあるときや「はい。」のような短い前置きは切り離さない。 */
export function Sentences({ children }: { children: string }) {
  const lines: string[] = []
  for (const sentence of children.split(/(?<=。)(?![」』）】])/u)) {
    if (!sentence) continue
    const previous = lines.length - 1
    if (previous >= 0 && lines[previous].length <= 8) lines[previous] += sentence
    else lines.push(sentence)
  }
  return lines.map((line, i) => <CopyLine key={i}>{line}</CopyLine>)
}

/**
 * 日本語の見出しが、スマホ幅で語の途中（「実際／の業務」「書／き方」など）で折り返されないようにする。
 * 「、」の直後で区切り、区切った塊ごとに inline-block にして、折り返しを塊の境目に寄せる。
 * 塊そのものが1行に収まらない幅では、塊の中で普通に折り返す（はみ出しはしない）
 */
export function PhraseWrap({ text }: { text: string }) {
  return text.split(/(?<=、)/).map((phrase, i) => (
    <span key={i} className="inline-block max-w-full text-balance">
      {phrase}
    </span>
  ))
}
