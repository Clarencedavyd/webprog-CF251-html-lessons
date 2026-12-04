// 1. Change content: greeting based on time of day
const title = document.querySelector("h1");
const hour = new Date().getHours();
const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
const greetingEl = document.createElement("p");
greetingEl.id = "greeting";
greetingEl.textContent = `${greeting}, and welcome to my page!`;
title.after(greetingEl);

// 2. Events + style: collapse/expand each section by clicking its heading
document.querySelectorAll("h2").forEach((heading) => {
  heading.style.cursor = "pointer";
  heading.title = "Click to show/hide";
  heading.addEventListener("click", () => {
    let el = heading.nextElementSibling;
    while (el && el.tagName !== "H2") {
      el.style.display = el.style.display === "none" ? "" : "none";
      el = el.nextElementSibling;
    }
  });
});

// 3. classList: dark mode button
const modeBtn = document.createElement("button");
modeBtn.id = "mode-btn";
modeBtn.textContent = "Toggle Dark Mode";
document.body.prepend(modeBtn);
modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// 4. Create elements: live date and time in the footer
const footer = document.createElement("p");
footer.id = "live-time";
document.body.append(footer);
function updateTime() {
  footer.textContent = "Today is " + new Date().toLocaleString();
}
updateTime();
setInterval(updateTime, 1000);

// 5. Images: highlight a gallery picture on hover
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("mouseover", () => (img.style.opacity = "0.7"));
  img.addEventListener("mouseout", () => (img.style.opacity = "1"));
});
