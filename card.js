const acceptedWords = ["noodle", "indomie", "noodles"];
const get = id => document.getElementById(id);
function show(id) {
  document.querySelectorAll("section").forEach(section => section.hidden = section.id !== id);
  document.querySelector("main").dataset.scene = id;
  const heading = get(id).querySelector("h1");
  heading.tabIndex = -1;
  heading.focus();
  window.scrollTo(0, 0);
}
document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const input = get("word");
  if (acceptedWords.includes(input.value.trim().toLowerCase())) {
    input.value = "";
    get("hint").textContent = "";
    show("envelope");
  } else {
    input.setAttribute("aria-invalid", "true");
    get("hint").textContent = "Teddy says try again. It usually comes in a little packet. ♡";
    input.focus();
    input.select();
  }
});
get("word").oninput = () => get("word").removeAttribute("aria-invalid");
document.querySelector(".envelope").onclick = () => show("letter");
get("next").onclick = () => {
  get("no").style.removeProperty("--x");
  get("no").style.removeProperty("--y");
  get("joke").textContent = "";
  show("question");
};
function dodge() {
  const button = get("no");
  const arena = button.parentElement;
  const travelX = arena.clientWidth - button.offsetWidth;
  const travelY = arena.clientHeight - button.offsetHeight;
  const oldX = parseFloat(button.style.getPropertyValue("--x") || "0") / 100;
  const oldY = parseFloat(button.style.getPropertyValue("--y") || "0") / 100;

  // Keep the new button clear of the previous hit area.
  let x, y;
  for (let attempt = 0; attempt < 25; attempt++) {
    x = Math.random();
    y = Math.random();
    if (Math.abs(x - oldX) * travelX > button.offsetWidth + 4 ||
        Math.abs(y - oldY) * travelY > button.offsetHeight + 4) break;
    x = oldX < .5 ? 1 : 0;
    y = oldY < .5 ? 1 : 0;
  }
  button.style.setProperty("--x", x * 100 + "%");
  button.style.setProperty("--y", y * 100 + "%");
  get("joke").textContent = "Oops. That button has little legs.";
}
get("no").onpointerenter = event => { if (event.pointerType === "mouse") dodge(); };
get("no").onpointerdown = event => { if (event.pointerType !== "mouse") dodge(); };
get("no").onclick = event => { if (event.detail === 0) dodge(); };
get("yes").onclick = () => {
  show("celebration");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 26; i++) {
    const heart = document.createElement("span");
    heart.className = "fall";
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = Math.random() * 96 + "%";
    heart.style.animationDelay = Math.random() * .6 + "s";
    heart.style.fontSize = 12 + Math.random() * 18 + "px";
    document.body.append(heart);
    setTimeout(() => heart.remove(), 2700);
  }
};
get("replay").onclick = () => show("letter");
