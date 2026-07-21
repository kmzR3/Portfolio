document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const burger = document.querySelector(".hamburger")
  const links = document.querySelector(".nav-links")
  if (burger) {
    burger.addEventListener("click", () => {
      links.classList.toggle("open")
      burger.classList.toggle("active")
    })
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => links.classList.remove("open"))
    })
  }

  // Active nav link
  const page = location.pathname.split("/").pop() || "index.html"
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href")
    if (href === page || (page === "" && href === "index.html")) {
      a.classList.add("active")
    }
  })

  // Scroll fade-up animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible")
          observer.unobserve(e.target)
        }
      })
    },
    { threshold: 0.15 },
  )
  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el))

  // Skill bar animation
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".bar-fill").forEach((bar) => {
            bar.style.width = bar.dataset.level
          })
          skillObserver.unobserve(e.target)
        }
      })
    },
    { threshold: 0.3 },
  )
  document.querySelectorAll(".skills-grid").forEach((el) => skillObserver.observe(el))

  // Contact form
  const form = document.getElementById("contactForm")
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      const btn = form.querySelector(".btn")
      btn.textContent = "Message Sent!"
      btn.style.background = "linear-gradient(135deg, #10b981, #06b6d4)"
      setTimeout(() => {
        btn.textContent = "Send Message"
        btn.style.background = ""
        form.reset()
      }, 2500)
    })
  }
})
