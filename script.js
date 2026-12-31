// "Tokyo Tonkotsu Ramen" becomes "tokyo-tonkotsu-ramen" (the image file name)
const slug = text => text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
const DIET = { veg: "Vegetarian", non: "Non vegetarian", ask: "Ask about diet" };

// Builds one dish: photo, name, price, description and diet mark
const dish = ([name, price, diet, text]) => `
  <article class="dish">
    <figure class="reveal"><img src="images/${slug(name)}.jpg" alt="${name}" loading="lazy" width="800" height="600"></figure>
    <div>
      <h4>${name}</h4>
      <p class="price">NPR ${price}</p>
      <p>${text}</p>
      <p class="diet ${diet}">${DIET[diet]}</p>
    </div>
  </article>`;

// Each category gets one large lead dish; CSS lists the other four beside it
const KANJI = ["麺", "寿司", "丼", "小皿", "焼", "甘味"];
const categories = Object.keys(MENU);
document.getElementById("tabs").innerHTML =
  categories.map(c => `<a href="#${slug(c)}">${c}</a>`).join("");
document.getElementById("menuList").innerHTML = categories.map((c, i) => `
  <section class="group" id="${slug(c)}">
    <h3>${c} <span lang="ja" aria-hidden="true">${KANJI[i]}</span></h3>
    <div class="course">${MENU[c].map(dish).join("")}</div>
  </section>`).join("");

const allDishes = Object.values(MENU).flat();
document.getElementById("favourites").innerHTML =
  FAVOURITES.slice(0, 3).map(n => dish(allDishes.find(d => d[0] === n))).join("");

// Contact details and social links (text only until a real link is added)
const link = (url, label) => url
  ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `${label} (link coming soon)`;
const r = RESTAURANT;
const social = `${link(r.instagram, "Instagram")}, ${link(r.facebook, "Facebook")}`;
document.getElementById("contactList").innerHTML =
  [["Address", r.address], ["Phone", r.phone], ["Hours", r.hours],
   ["Map", link(r.maps, "Google Maps")], ["Social", social]]
  .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
document.getElementById("footerContact").innerHTML = `${r.address}, ${r.phone}<br>${social}`;

// Mobile navigation drawer
const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
const setNav = open => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
toggle.onclick = () => setNav(!nav.classList.contains("open"));
nav.onclick = () => setNav(false);
document.addEventListener("keydown", e => e.key === "Escape" && setNav(false));

// Highlight the category currently on screen
const tabs = [...document.querySelectorAll("#tabs a")];
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  tabs.forEach(tab => {
    const active = tab.hash === "#" + entry.target.id;
    tab.classList.toggle("active", active);
    active ? tab.setAttribute("aria-current", "true") : tab.removeAttribute("aria-current");
    // Slide the tab bar sideways so the active tab stays visible
    if (active) tab.parentElement.scrollTo({ left: tab.offsetLeft - 16 });
  });
}), { rootMargin: "-30% 0px -65% 0px" });
document.querySelectorAll(".group").forEach(g => watcher.observe(g));

// Unveil each photo once as it scrolls into view
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const unveil = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); unveil.unobserve(e.target); }
  }));
  document.querySelectorAll(".reveal").forEach(el => { el.classList.add("hide"); unveil.observe(el); });
}