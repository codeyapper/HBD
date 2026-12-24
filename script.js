const NAME = "little sister"; // put her name or nickname here

const $ = id => document.getElementById(id);
const cake = $("cake"), stage = $("stage");
$("hi").textContent = "Happy birthday, " + NAME;

function add(cls, css) {
  const el = document.createElement("div");
  el.className = cls;
  el.style.cssText = css;
  cake.appendChild(el);
  return el;
}

// a round tier made of 36 flat strips plus a lid
function tier(r, top, h, color) {
  const w = 2 * r * Math.tan(Math.PI / 36) + 1;
  for (let i = 0; i < 36; i++) {
    add("side", `width:${w}px;height:${h}px;left:${-w / 2}px;top:${top}px;` +
      `background:linear-gradient(#fff 0 14px,${color} 14px);transform:rotateY(${i * 10}deg) translateZ(${r}px)`);
  }
  add("top", `width:${2 * r}px;height:${2 * r}px;left:${-r}px;top:${top - r}px;background:#fff4f7;transform:rotateX(90deg)`);
}

add("top", "width:260px;height:260px;left:-130px;top:-50px;background:#e8d5ff;transform:rotateX(90deg)"); // plate
tier(100, 20, 60, "#ff9fbd");
tier(65, -35, 55, "#ffc2d4");

const candles = [0, 1, 2, 3, 4].map(i => {
  const a = i * Math.PI * 2 / 5;
  return { el: add("candle", "top:-71px"), x: 38 * Math.sin(a), z: 38 * Math.cos(a) };
});

let angle = 0, lastX = null, touched = false;
function draw() {
  cake.style.transform = `rotateX(-22deg) rotateY(${angle}deg)`;
  // keep candles facing the viewer
  candles.forEach(c => c.el.style.transform = `translate3d(${c.x}px,0,${c.z}px) rotateY(${-angle}deg)`);
}
stage.onpointerdown = e => { lastX = e.clientX; touched = true; stage.setPointerCapture(e.pointerId); };
stage.onpointermove = e => { if (lastX === null) return; angle += (e.clientX - lastX) * 0.6; lastX = e.clientX; draw(); };
stage.onpointerup = stage.onpointercancel = () => lastX = null;

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
(function spin() {
  if (!touched && !calm) angle += 0.3;
  draw();
  requestAnimationFrame(spin);
})();

$("blow").onclick = () => {
  const out = cake.classList.toggle("out");
  $("blow").textContent = out ? "Light again" : "Blow candles";
  $("wish").textContent = out ? "Wish sent. I hope it comes true." : "Drag the cake to spin it. Then make a wish.";
};

$("open").onclick = () => {
  const show = $("letter").classList.toggle("show");
  $("open").setAttribute("aria-expanded", show);
  document.querySelector(".label").textContent = show ? "Close letter" : "Open your letter";
};
