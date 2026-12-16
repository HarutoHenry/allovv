"use client"

import { useEffect } from "react"

export function ScrollTop() {
  useEffect(() => {
    window.history.scrollRestoration = "manual"
  }, [])

  return null
}
