export const initiativeArticles = [
  {
    id: "real-estate-ai",
    path: "/guides/real-estate-ai",
    category: "AI × 不動産事業",
    heading: ["不動産の業務を", "AIで仕組み化"],
    introLines: ["不動産の現場で、仕事の流れを伺います。", "今のExcelや帳票を生かし、", "必要な業務を一つから仕組み化します。"],
    art: "/images/initiatives/allovv-jusetsu-side-by-side.webp",
    title: "AI x 不動産事業",
    summaryLines: ["現場で仕事の流れを伺い、", "普段の業務に合う仕組みを一緒に作ります。"],
    subtitle: ["重説仕組み化や", "ポータルサイト入力自動化など"],
    action: "依頼・取り組みを見る",
    headline: "不動産売買の契約後事務をAIで回す｜決済までの期限管理5つ",
    noteHref: "https://note.com/allovv/n/n22a8bed3790b",
    description: "売買契約の翌日から引き渡しまで、何をいつ確認するか。契約書から期日を拾い、必要書類をそろえる流れに沿って、AIに任せる作業と担当者が判断する箇所を紹介します。",
  },
  {
    id: "industry-ai",
    path: "/guides/ai-training-fde",
    category: "AI研修・FDE（AI仕組み化）",
    heading: ["法人向けAI研修と", "業務の仕組み化"],
    storyHeading: ["社員が使えるAIを、", "いつもの仕事に。"],
    introLines: ["御社の書類で学ぶAI研修と、", "毎日の仕事に合わせた仕組みづくり。", "どこから始めるか、一緒に考えます。"],
    art: "/images/initiatives/training-session.webp",
    title: "AI仕組み化(FDE)",
    summaryLines: ["普段の仕事を題材にしたAI研修と、", "現場で使う仕組みづくりを支援します。"],
    action: "詳細",
    headline: "サービス業の業務効率化をAIで実現する方法｜飲食・美容・小売・宿泊 対応プロンプト集",
    noteHref: "https://note.com/allovv/n/n1b2bae850d35",
    description: "飲食・美容・小売・宿泊では、どの仕事にAIを使えるか。業種ごとの具体例と、現場で試せるプロンプトを紹介します。",
  },
] as const

export type InitiativeArticle = (typeof initiativeArticles)[number]
