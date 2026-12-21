import { Sentences } from "@/components/phrase-wrap"

function withLinks(text: string) {
  return text.split(/(https?:\/\/[^\s<]+)/g).map((part, i) =>
    i % 2 === 0 ? part : (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent-purple underline underline-offset-2 hover:opacity-70 break-all transition-opacity"
      >
        {part}
      </a>
    )
  )
}

function Paragraph({ text }: { text: string }) {
  if (!text.includes("**") && !/https?:/.test(text)) {
    return <Sentences>{text}</Sentences>
  }

  // 強調部分とURLだけを要素に変換し、原稿中のHTMLは文字として表示する。
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 0 ? withLinks(part) : <strong key={i}>{withLinks(part)}</strong>
  )
}

function NewsBlock({ block }: { block: string }) {
  if (block.startsWith("## ")) {
    return <h2 className="text-navy text-base font-medium mt-12 mb-4">{block.slice(3)}</h2>
  }
  if (block.startsWith("- ")) {
    const items = block.split("\n").filter((line) => line.startsWith("- "))
    return (
      <ul className="list-disc list-outside pl-5 mb-6 space-y-2">
        {items.map((line, i) => (
          <li key={i} className="text-balance">{line.slice(2).replaceAll("**", "")}</li>
        ))}
      </ul>
    )
  }
  return <p className="mb-6"><Paragraph text={block} /></p>
}

export function NewsBody({ body }: { body: string }) {
  return (
    <div className="prose-custom text-navy/80 text-sm leading-[2]">
      {body.split("\n\n").map((block, i) => <NewsBlock key={i} block={block} />)}
    </div>
  )
}
