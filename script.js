// A Letter for You — local-only GitHub Pages prototype
// Demo names and greeting templates are intentionally editable here.

const PEOPLE = [
  { id: "sonya", names: ["Соня", "София", "Софа", "Софийка"], role: "близкая подруга", text: "Сонь, с Новым годом! ❤️\n\nПусть этот год принесёт тебе побольше моментов, от которых действительно тепло на душе, классных возможностей и поводов собой гордиться. Желаю, чтобы рядом были свои люди, планы сбывались, а всякая ерунда обходила стороной. Спасибо, что ты есть в моей жизни. Ты мне правда как сестра. Обнимаю!" },
  { id: "pavel", names: ["Павел", "Паша", "Павлик", "Пашка", "Павлуша"], role: "друг", text: "Паш, с Новым годом, дружище! Желаю, чтобы в новом году всё складывалось как надо: деньги водились, планы не оставались только планами, а поводов для хороших новостей было побольше. Держи свой курс и не теряйся!" },
  { id: "anton", names: ["Антон", "Антох", "Антоха", "Тоха"], role: "давний друг", text: "Антох, с Новым годом, дружище! Давно не виделись, надо бы это исправлять. Желаю тебе побольше крутых возможностей, хороших людей рядом и движухи, которая приносит удовольствие. Пусть год будет удачным, без лишней суеты. Не пропадай, легенда!" }
];

const GENERIC_OPENINGS = [
  "Ну что, с Новым годом тебя!",
  "С наступившим! Надеюсь, ты уже успел поймать праздничный вайб.",
  "Вот и новый год. Самое время оставить лишнее в прошлом и двигаться дальше."
];
const GENERIC_WISHES = [
  "Желаю побольше поводов улыбаться, классных возможностей и людей, с которыми можно быть собой.",
  "Пусть планы постепенно становятся реальностью, деньги приходят вовремя, а проблемы решаются без лишнего квеста.",
  "Пусть впереди будет больше хороших новостей, спонтанных приключений и моментов, которые захочется запомнить."
];
const GENERIC_ENDINGS = [
  "Короче, пусть год будет реально хорошим. Береги себя и своих.",
  "Пусть всё важное получается, а ненужное проходит мимо. Хорошего тебе года!",
  "Залетай в новый год красиво. Без лишнего негатива, зато с хорошим настроением!"
];

const $ = (id) => document.getElementById(id);
const screens = ["welcome", "delivery", "card-screen", "letter-screen"];
let currentGreeting = "";
let dragStartY = null;
let opened = false;

function normalizeName(value) {
  return value.toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zа-я0-9]/gi, "");
}
function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
function findPerson(name) {
  const key = normalizeName(name);
  if (!key) return null;
  return PEOPLE.find(person => person.names.some(alias => normalizeName(alias) === key)) || null;
}
function makeGenericGreeting(name) {
  const greetingName = name.trim().replace(/\s+/g, " ");
  return `${pick(GENERIC_OPENINGS)}${greetingName ? `, ${greetingName}` : ""}!\n\n${pick(GENERIC_WISHES)}\n\n${pick(GENERIC_ENDINGS)}`;
}
function showScreen(id) {
  screens.forEach(screen => $(screen).classList.toggle("hidden", screen !== id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2300);
}
function makeSnow() {
  const snow = $("snow");
  for (let i = 0; i < 65; i++) {
    const flake = document.createElement("i");
    flake.className = "flake";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${7 + Math.random() * 13}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.opacity = `${.2 + Math.random() * .65}`;
    flake.style.width = flake.style.height = `${1 + Math.random() * 3}px`;
    snow.appendChild(flake);
  }
}
function beginDelivery() {
  const courierTypes = [
    { icon: "🌀", title: "Небольшая пространственная доставка", subtitle: "Похоже, письмо только что прибыло через портал." },
    { icon: "🕊️", title: "Почта работает даже в праздники", subtitle: "Пернатый курьер доставил кое-что лично для тебя." },
    { icon: "🦔", title: "Срочная доставка от ёжика", subtitle: "Курьер немного колючий, но письмо целое." },
    { icon: "✨", title: "Маленькое новогоднее чудо", subtitle: "Письмо спустилось прямо с зимнего неба." }
  ];
  const delivery = pick(courierTypes);
  $("delivery-title").textContent = delivery.title;
  $("delivery-subtitle").textContent = delivery.subtitle;
  $("courier").textContent = delivery.icon;
  $("courier").classList.remove("arrive");
  $("envelope").classList.remove("show", "open");
  $("open-controls").classList.add("hidden");
  $("interaction-hint").textContent = "Курьер уже доставил письмо. Нажми на конверт.";
  showScreen("delivery");
  setTimeout(() => {
    $("courier").classList.add("arrive");
    setTimeout(() => $("envelope").classList.add("show"), 650);
  }, 250);
}
function openEnvelope() {
  if (opened) return;
  opened = true;
  $("envelope").classList.add("open");
  $("interaction-hint").textContent = "Печать снята. Письмо внутри!";
  $("open-controls").classList.add("hidden");
  setTimeout(() => {
    showScreen("card-screen");
    setTimeout(() => $("greeting-card").classList.add("ready"), 250);
  }, 950);
}
function extractCard() {
  $("greeting-card").classList.add("ready");
  $("greeting-card").animate([
    { transform: "translateY(0) scale(1)", opacity: 1 },
    { transform: "translateY(-180px) scale(1.06)", opacity: 1 },
    { transform: "translateY(-15px) scale(1)", opacity: 1 }
  ], { duration: 1000, easing: "cubic-bezier(.2,.8,.2,1)" });
  setTimeout(() => {
    $("letter-body").textContent = currentGreeting;
    showScreen("letter-screen");
  }, 950);
}

$("name-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const rawName = $("name-input").value.trim();
  if (!normalizeName(rawName)) { toast("Напиши, пожалуйста, имя."); return; }
  const person = findPerson(rawName);
  currentGreeting = person ? person.text : makeGenericGreeting(rawName);
  $("letter-heading").textContent = person ? `С Новым годом, ${rawName}!` : `С Новым годом, ${rawName}!`;
  opened = false;
  beginDelivery();
});
$("envelope").addEventListener("click", () => {
  if (!opened) {
    $("interaction-hint").textContent = "Выбери, как открыть письмо.";
    $("open-controls").classList.remove("hidden");
  }
});
$("envelope").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); $("envelope").click(); }
});
$("open-button").addEventListener("click", openEnvelope);
$("tear-button").addEventListener("click", () => {
  $("envelope").animate([{ transform: "translateX(0) rotate(0)" },{ transform: "translateX(-8px) rotate(-2deg)" },{ transform: "translateX(8px) rotate(2deg)" },{ transform: "translateX(0) rotate(0)" }], {duration:450});
  setTimeout(openEnvelope, 450);
});
$("extract-button").addEventListener("click", extractCard);
$("greeting-card").addEventListener("pointerdown", (e) => { dragStartY = e.clientY; $("greeting-card").setPointerCapture(e.pointerId); });
$("greeting-card").addEventListener("pointerup", (e) => {
  if (dragStartY !== null && dragStartY - e.clientY > 35) extractCard();
  dragStartY = null;
});
$("greeting-card").addEventListener("click", extractCard);
$("greeting-card").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") extractCard(); });
$("restart-button").addEventListener("click", () => {
  $("name-input").value = "";
  $("courier").classList.remove("arrive");
  $("envelope").classList.remove("show", "open");
  $("greeting-card").classList.remove("ready");
  showScreen("welcome");
});
makeSnow();
