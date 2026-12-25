import * as React from "react"
import { createRoot } from "react-dom/client"
import { FrostedFolderLookbook } from "./components/ui/frosted-folder-lookbook"

const sheets = Array.from(document.querySelectorAll<HTMLElement>("article.project"), article => {
  const image = article.querySelector<HTMLImageElement>(".project-screen img")!
  return {
    href: "#" + article.id,
    image: image.getAttribute("src")!,
    alt: image.alt,
    title: article.querySelector("h3")!.textContent!,
    detail: article.querySelector(".tags li")?.textContent ?? "",
  }
})

createRoot(document.getElementById("project-book")!).render(
  <FrostedFolderLookbook
    sheets={sheets}
    title="Vlad Rukasov"
    subtitle="Software development portfolio"
    line={sheets.length + " selected projects"}
    footer="Kyiv, Ukraine"
    wordmark="vld"
    openLabel="Open project book"
    closeLabel="Close project book"
    height="clamp(460px, calc(100svh - 108px), 900px)"
  />
)
