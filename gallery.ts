type Slide = { file: string; caption: string }

const additional: Record<string, Slide[]> = {
  enf: [
    {file: "enf-product.jpg", caption: "Product details and size selection"},
    {file: "enf-cart.jpg", caption: "Shopping cart with the selected size and subtotal"},
  ],
  slotflow: [
    {file: "slotflow-search.webp", caption: "Room search with location, capacity and equipment filters"},
  ],
  resumeai: [
    {file: "resumeai-dashboard.webp", caption: "Dashboard with uploaded resumes and recent analyses"},
    {file: "resumeai-upload.webp", caption: "Upload a resume for analysis"},
    {file: "resumeai-resume-analysis.webp", caption: "Analysis report for a sample resume"},
  ],
  yapiko: [
    {file: "yapiko-home.webp", caption: "Yapiko Kyiv storefront homepage"},
    {file: "yapiko-menu.webp", caption: "Menu catalog and category navigation"},
  ],
  "telegram-order-bot": [
    {file: "telegram-request.webp", caption: "Service and budget choices from a local run of the bot handlers"},
  ],
}

export function setupGallery(article: HTMLElement) {
  const figure = article.querySelector<HTMLElement>("figure.project-screen")!
  const image = figure.querySelector("img")!
  const link = figure.querySelector("a")!
  const caption = figure.querySelector("figcaption")!
  const slides = [
    {file: image.getAttribute("src")!, caption: caption.textContent!, alt: image.alt},
    ...additional[article.id].map(slide => ({
      file: "images/gallery/" + slide.file, caption: slide.caption, alt: slide.caption,
    })),
  ]

  const controls = document.createElement("div")
  controls.className = "gallery-controls"
  const count = document.createElement("span")
  count.setAttribute("aria-live", "polite")
  let current = 0

  function move(delta: number) {
    current = (current + delta + slides.length) % slides.length
    const slide = slides[current]
    image.src = slide.file
    image.alt = slide.alt
    link.href = slide.file
    link.setAttribute("aria-label", "Open full-size screenshot: " + slide.caption)
    caption.textContent = slide.caption
    count.textContent = (current + 1) + " / " + slides.length
  }

  function button(label: string, arrow: string, delta: number) {
    const element = document.createElement("button")
    element.type = "button"
    element.textContent = arrow
    element.setAttribute("aria-label", label)
    element.onclick = () => move(delta)
    return element
  }
  controls.append(button("Previous screenshot", "←", -1), count, button("Next screenshot", "→", 1))
  figure.append(controls)
  figure.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    move(event.key === "ArrowLeft" ? -1 : 1)
  })

  let start: Touch | undefined
  let swiped = false
  link.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : undefined
    swiped = false
  }, {passive: true})
  link.addEventListener("touchend", event => {
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.clientY)) {
      swiped = true
      move(dx < 0 ? 1 : -1)
    }
    start = undefined
  }, {passive: true})
  link.addEventListener("click", event => {
    if (swiped) event.preventDefault()
    swiped = false
  })
  move(0)
}
