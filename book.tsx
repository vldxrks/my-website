import * as React from "react"
import { createRoot } from "react-dom/client"
import { FrostedFolderLookbook } from "./components/ui/frosted-folder-lookbook"

const projects = Array.from(document.querySelectorAll<HTMLElement>("article.project"))
const sheets = projects.map((article, index) => {
  const image = article.querySelector<HTMLImageElement>(".project-screen img")!
  return {
    href: "#" + article.id,
    image: image.getAttribute("src")!,
    alt: image.alt,
    title: article.querySelector("h3")!.textContent!,
    detail: article.querySelector(".tags li")?.textContent ?? "",
    code: String(index + 1).padStart(2, "0"),
  }
})
const pages = [...projects, document.getElementById("about")!, document.getElementById("contact")!]
const root = createRoot(document.getElementById("project-book")!)
const counter = document.getElementById("position")!
const next = document.getElementById("next-project")! as HTMLAnchorElement
const label = (value: number) => String(value).padStart(2, "0")

function renderRoute() {
  const hash = location.hash
  const page = pages.find(item => "#" + item.id === hash)
  const opened = Boolean(page || hash === "#projects")
  document.body.dataset.view = page ? "reader" : opened ? "spread" : "cover"
  pages.forEach(item => { item.hidden = item !== page })
  const index = projects.indexOf(page!)
  counter.textContent = index < 0 ? "" : label(index + 1) + " / " + label(projects.length)
  next.hidden = index < 0
  if (index >= 0) next.href = sheets[(index + 1) % sheets.length].href
  document.querySelectorAll(".mast nav a").forEach(a => {
    const current = a.getAttribute("href") === (index >= 0 ? "#projects" : hash)
    if (current) a.setAttribute("aria-current", "page")
    else a.removeAttribute("aria-current")
  })
  root.render(<FrostedFolderLookbook
    sheets={sheets} title="Project archive" subtitle="Vlad Rukasov" line="Software development"
    footer="Selected work" wordmark="vld" openLabel="Open the archive" closeLabel="Close the archive"
    requestedOpen={opened} defaultOpen={opened} height="max(460px, calc(100svh - 112px))"
    onOpenChange={open => {
      if (!document.body.matches('[data-view="reader"]') && open !== (location.hash === "#projects")) {
        location.hash = open ? "projects" : "top"
      }
    }}
  />)
  window.scrollTo(0, 0)
  if (page) {
    const heading = page.querySelector<HTMLElement>("h2,h3")!
    heading.tabIndex = -1
    heading.focus({preventScroll:true})
  } else requestAnimationFrame(() => document.querySelector<HTMLElement>(".ffl-hint")?.focus({preventScroll:true}))
}
window.addEventListener("hashchange", renderRoute)
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.body.dataset.view === "reader") location.hash = "projects"
})
renderRoute()
