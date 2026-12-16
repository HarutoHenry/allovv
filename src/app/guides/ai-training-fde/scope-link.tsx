"use client"

export function ScopeLink({ className }: { className: string }) {
  return (
    <a
      className={className}
      href="/services/ai-consulting#scope"
      onClick={event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        // ScrollTop defaults to manual. Let the browser restore this guide entry on Back.
        window.history.scrollRestoration = "auto"
      }}
    >
      支援範囲と成果物を見る <span aria-hidden="true">→</span>
    </a>
  )
}
