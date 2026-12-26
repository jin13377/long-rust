const $ = (q) => document.querySelector(q),
  all = (q) => document.querySelectorAll(q);
// The page is written in Swedish; this is the English of it.
const EN = {
  inapp: "You are in a built-in browser. Tap ⋯ and choose “Open in browser”. The game runs better there.",
  n1: "Garage",
  n2: "Roads",
  n3: "The dead",
  n4: "Weapons",
  n5: "Radio",
  n6: "How to drive",
  full: "Full screen",
  g1: "Start with a tired Cardinal",
  g2: "Every run earns scrap. Scrap becomes tyres, engine, tank, spikes and nitro, and all of it shows on the car. Finish one vehicle and you may buy the next.",
  r1: "Six roads, from autumn farmland to where the light ends",
  r2: "Sun, fog, rain, snow and thunder take turns. Bad weather pays better.",
  d1: "Five kinds of dead",
  d2: "They grab the car, tear panels off and drag it down. Run them over, shoot them or let a fuel drum do the work.",
  w1: "Put something on the roof",
  w2: "The weapons aim and fire by themselves. You drive.",
  l1: "There is a lever in Pine Pass",
  l2: "Roll up to it slowly. That is all we are saying.",
  m1: "98.3 plays Neon Rune",
  m2: "Twenty-seven songs, the same as in the car.",
  prev: "Back",
  hit: "Listen",
  next: "Next",
  k1: "How to drive",
  k2: "Keep the car level in the air and land on the wheels. A gamepad works too.",
  k3: "On a phone everything is on the screen. Turn it sideways, and use wifi the first time. You need a computer or a fairly new phone.",
  copy: "Copy link",
  f2: "Licences",
  home: "Home",
  gallery: "Gallery",
  game: "About",
  dev: "Development",
  download: "Download",
  share: "Share",
  shots: "In-game shots",
  lead: "Drive through hordes of zombies. Collect scrap. Build a car that can go the extra mile.",
  play: "Play now",
  size: "Free in your browser · No installation",
  intro:
    "All you wanted was to fill up and drive home. The voices on the radio start to sound strange. Under the next street lamp, someone is standing in the road.",
  loop: "The Long Rust is a side-scrolling 2.5D survival game. When the tank runs dry or the car gives out, take your scrap back to the garage. Rebuild and see how far you can get on six different roads.",
  behind: "Behind the game",
  vibe: "Vibe coding in the garage",
  vibe1:
    "What should it feel like to drive a car that's barely holding together? That was the starting point for The Long Rust. I described the feeling to AI, took the result for a spin and asked for changes. Sometimes it was the speed lost in a crowd of zombies. Sometimes it was how long a door should flap on its last hinge before flying off.",
  vibe2:
    "The game runs in Godot. Under the panels there's a frame, seats and an engine. Python scripts build the models in Blender, and each panel takes its own hits in the game. Driving physics work in two dimensions, even when you change cameras and get behind the wheel.",
  vibe3:
    "For now I'm sharing the game with friends. Give it a go and tell me how far you got and what made you try another run. A Steam release is a possibility down the road.",
  get: "Play or download",
  web: "Browser",
  websize: "About 140 MB on first launch",
  webinfo: "Play right away. Your progress stays in this browser. Turn your phone sideways for touch controls.",
  windowsinfo:
    "Extract the entire ZIP. Run LongRust.exe inside the folder. Windows may show a warning because this test build is unsigned.",
  androidinfo:
    "Open the APK on an ARM64 Android phone. This is a test build signed with a debug key, distributed outside Google Play.",
  windows: "Get ZIP",
  android: "Get APK",
  top: "Back to top ↑",
  send: "Share the game",
  local: "This is a local preview. The link opens the published version, which may look different.",
  f1: "The Long Rust is in development. Music by Neon Rune.",
};
const SV = {};
for (const e of all("[data-t]")) SV[e.dataset.t] = e.textContent;
let lang = "sv";
const T = (sv, en) => (lang === "sv" ? sv : en);

const STEP = [
  ["Som den hittades", "As found"],
  ["Hjul och fjädring", "Wheels and suspension"],
  ["Förstärkt kaross", "Reinforced body"],
  ["Fullt utrustad", "Fully upgraded"],
];
const CARS = [
  [
    "Cardinal",
    ["Sportkupé", "Fastback"],
    ["Snabb, låg och balanserad. Den du börjar med.", "Quick, low and balanced. The one you start with."],
  ],
  [
    "Harrow",
    ["Kombi", "Estate"],
    [
      "Långbent och outtröttlig. Bättre direkt ur ladan än Cardinal någonsin blev.",
      "Long-legged and tireless. Better out of the shed than the Cardinal ever got.",
    ],
  ],
  [
    "Jackal",
    ["Motorcykel", "Motorcycle"],
    [
      "Snabbast på vägen och hemma i bergen. Hoppa över de döda, plöj dem inte.",
      "Fastest thing on the road and at home on a mountain. Jump the dead, don't plough them.",
    ],
  ],
  [
    "Oxbow",
    ["Pickup", "Pickup"],
    ["Bondjärn. Går genom murar och folkmassor.", "Farm iron. Walks through walls and crowds."],
  ],
  [
    "Tusker",
    ["Expeditionsbil 4×4", "Expedition 4×4"],
    [
      "Byggd för där ljuset tar slut. Alla hjul drar, och lamporna når längre än någon annans.",
      "Built for where the light ends. Every wheel pulls, and its lamps reach further than any other's.",
    ],
  ],
];
const FILE = [0, 1, 3, 2, 4];
const ROADS = [
  [
    "Ash Road",
    "2 600 m",
    [
      "Bondland, ett dött raffinaderi och stenbrottet bakom det.",
      "Farm country, a dead refinery and the quarry behind it.",
    ],
  ],
  [
    "Salt Highway",
    "3 300 m",
    [
      "Motorvägen rasade när havet försvann. Långa hopp mellan det som står kvar.",
      "The motorway came down with the sea. Long jumps between what is left of it.",
    ],
  ],
  [
    "Pine Pass",
    "3 700 m",
    [
      "Upp genom skogen och över toppen, i kall dimma.",
      "Up through the timber country and over the top, in cold fog.",
    ],
  ],
  [
    "Cinder City",
    "4 300 m",
    [
      "Där allt började. Natt, eldar och alla som aldrig kom ut.",
      "Where it started. Night, fires, and everyone who never got out.",
    ],
  ],
  [
    "Blackout",
    "4 700 m",
    [
      "Bortom staden lättar röken aldrig. Ingen sol, ingen måne, inget ljus utom ditt.",
      "Past the city the smoke never lifts. No sun, no moon, no lights but yours.",
    ],
  ],
  [
    "Boneyard Mile",
    "2 750 m",
    [
      "Motorvägen ut ur staden, i skymning. Alla skulle hit och ingen kom fram. Öppen från början.",
      "The motorway out of the city, at dusk. Everyone headed here and nobody got through. Open from the start.",
    ],
  ],
];
const DEAD = [
  [
    "Zombie",
    [
      "Långsam och dum, men de kommer i klungor och hänger sig fast. Håll farten uppe.",
      "Slow and stupid, but they come in crowds and hang on. Keep moving.",
    ],
  ],
  [
    "Leaper",
    [
      "Hoppar upp på allt som går under 54 km/h. Bromsa hårt för att skaka av den.",
      "Jumps on anything slower than 54 km/h. Brake hard to shake it off.",
    ],
  ],
  [
    "Crawler",
    [
      "För låg för stötfångaren. Den far in under hjulen, så räkna med ett skutt.",
      "Too low for the bumper. It goes under the wheels, so expect a hop.",
    ],
  ],
  [
    "Bloater",
    [
      "Full av gas och spricker när den träffas. Kör på snabbt och var borta.",
      "Full of gas and bursts when hit. Hit it fast and be gone.",
    ],
  ],
  [
    "Brute",
    [
      "Tvärstoppar en lätt bil och knuffar den bakåt. Kom i full fart eller med spikar.",
      "Stops a light car dead and shoves it back. Come at full speed, or with spikes.",
    ],
  ],
];
const GUNS = [
  [
    ["Kulspruta", "Machine gun"],
    ["Mejar en rad i taget.", "Mows them down a row at a time."],
  ],
  [
    ["Kanon", "Cannon"],
    ["Få skott, stora hål. Öppnar väggar.", "Few rounds, big holes. Opens walls."],
  ],
  [
    ["Missiler", "Missiles"],
    ["Letar själva upp sina mål.", "Find their own way."],
  ],
  [
    ["Gruvlaser", "Mining laser"],
    ["Skär rakt igenom och laddar om sig själv.", "Cuts straight through and recharges by itself."],
  ],
];
const KEYS = [
  [
    ["W", "↑"],
    ["Gas", "Gas"],
  ],
  [
    ["S", "↓"],
    ["Broms, sedan back", "Brake, then reverse"],
  ],
  [
    ["A", "D"],
    ["Luta bakåt och framåt i luften", "Tilt back and forward in the air"],
  ],
  [["Shift"], ["Nitro", "Nitro"]],
  [["H"], ["Tuta", "Horn"]],
  [["C"], ["Byt kamera, även förarplatsen", "Next camera, the driver's seat too"]],
  [
    ["B", "T"],
    ["Förra och nästa låt, håll inne T för att stänga av", "Previous and next song, hold T to switch off"],
  ],
  [["F1"], ["Alla knappar, och volymen", "Every key, and the volume"]],
  [["Esc"], ["Paus", "Pause"]],
];
const data = (id) => {
  try {
    return JSON.parse($(id).textContent);
  } catch {
    return {};
  }
};
const tracks = data("#songs-data");
const SONGS = Array.isArray(tracks) ? tracks : [];

const el = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const pic = (src, alt = "") => {
  const e = el("img", undefined, "pic");
  e.loading = "lazy";
  e.alt = alt;
  e.src = "img/" + src + ".webp";
  return e;
};

// the garage: one picture over the other, so that only the car seems to change
let car = 0,
  step = 0;
const room = $("#room");
const show = () => {
  const e = pic("car" + FILE[car] + step, CARS[car][0]);
  e.loading = "eager";
  e.style.opacity = 0;
  room.append(e);
  e.decode()
    .then(() => {
      if (room.lastChild !== e) return;
      e.style.opacity = 1;
      setTimeout(() => {
        if (room.lastChild === e) room.replaceChildren(e);
      }, 320);
    })
    .catch(() => e.remove());
  all("#cars button").forEach((b, i) => b.setAttribute("aria-pressed", i === car));
  all("#steps button").forEach((b, i) => {
    b.setAttribute("aria-pressed", i === step);
    b.classList.toggle("lit", i <= step);
  });
  $("#about").textContent = T(...CARS[car][2]);
};

const fill = () => {
  document.documentElement.lang = lang;
  for (const e of all("[data-t]")) e.textContent = (lang === "sv" ? SV : EN)[e.dataset.t];
  all("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#cars").replaceChildren(
    ...CARS.map((c, i) => {
      const b = el("button");
      b.append(el("b", c[0]), el("span", T(...c[1])));
      b.onclick = () => {
        car = i;
        show();
      };
      return b;
    }),
  );
  $("#steps").replaceChildren(
    ...STEP.map((s, i) => {
      const b = el("button", T(...s));
      b.onclick = () => {
        step = i;
        show();
      };
      return b;
    }),
  );
  const card = (src, name, line, extra) => {
    const li = el("li"),
      d = el("div");
    d.append(el("h3", name));
    if (extra) d.append(el("b", extra));
    d.append(el("p", line));
    li.append(pic(src), d);
    return li;
  };
  $("#list").replaceChildren(...ROADS.map((r, i) => card("road" + i, r[0], T(...r[2]), r[1])));
  $("#who").replaceChildren(...DEAD.map((r, i) => card("dead" + i, r[0], T(...r[1]))));
  $("#roof").replaceChildren(...GUNS.map((r, i) => card("gun" + i, T(...r[0]), T(...r[1]))));
  $("#how").replaceChildren(
    ...KEYS.flatMap(([k, t]) => {
      const a = el("dt");
      a.append(...k.map((x) => el("kbd", x)));
      return [a, el("dd", T(...t))];
    }),
  );
  show();
  tell();
  localize();
};

// the radio: the very files the game plays
const player = new Audio();
let on = -1;
const can = SONGS.length && player.canPlayType('audio/ogg; codecs="vorbis"') !== "";
const tell = () => {
  $("#fm").hidden = !can;
  $("#fm").setAttribute("aria-pressed", !player.paused);
  $("#now").textContent = !can
    ? T("98.3 HÖRS I SPELET", "98.3 PLAYS IN THE GAME")
    : on < 0
      ? "98.3 NEON RUNE"
      : "98.3 " + SONGS[on][0].toUpperCase();
  $("#hit").textContent = on >= 0 && !player.paused ? T("Pausa", "Pause") : T("Lyssna", "Listen");
  all("#songs button").forEach((b, i) => b.setAttribute("aria-pressed", i === on));
};
const tune = (i) => {
  on = (i + SONGS.length) % SONGS.length;
  player.src = "play/radio/" + SONGS[on][1] + ".ogg";
  player.volume = Math.min(1, 0.8 * 10 ** (SONGS[on][2] / 20));
  player.play().catch(radioError);
  tell();
};
$("#songs").replaceChildren(
  ...SONGS.map((s, i) => {
    const li = el("li"),
      b = el("button", s[0]);
    b.disabled = !can;
    b.onclick = () => tune(i);
    li.append(b);
    return li;
  }),
);
$("#hit").onclick = () => {
  if (on < 0) tune(Math.floor(Math.random() * SONGS.length));
  else if (player.paused) player.play().catch(radioError);
  else player.pause();
};
$("#next").onclick = () => tune(on + 1);
$("#prev").onclick = () => tune(on < 0 ? 0 : on - 1);
for (const b of ["#hit", "#next", "#prev"]) $(b).disabled = !can;
player.onplay = player.onpause = tell;
player.onended = () => tune(on + 1);

const shots = [
  [2, "Ett hopp över Salt Highway", "Catching air on Salt Highway"],
  [45, "Skymning på Boneyard Mile", "Dusk on Boneyard Mile"],
  [27, "Cardinal tappar en dörr på Ash Road", "The Cardinal loses a door on Ash Road"],
  [14, "Under gatlyktan i Cinder City", "Under a street lamp in Cinder City"],
  [3, "Jackal i snöstorm på Pine Pass", "The Jackal in a snowstorm on Pine Pass"],
  [20, "Tusker med kanon i garaget", "The Tusker with a cannon in the garage"],
  [9, "En bränsletunna exploderar", "A fuel drum explodes"],
  [47, "När karossen ger upp", "When the body gives out"],
  [39, "Vid ratten i Cardinal", "Behind the wheel of the Cardinal"],
  [16, "Vägvalet vid Ridge Road", "The fork at Ridge Road"],
];
const work = [
  [26, "Skadetest · Motorhuven lossnar", "Damage test · The hood flies off"],
  [31, "Figurtest · Från 3D till målad 2D", "Character test · From 3D to painted 2D"],
  [38, "Föraren · Rörelsen vid inbromsning", "Driver · Movement under braking"],
  [35, "Ljustest · Dator och webb sida vid sida", "Lighting test · Desktop and web side by side"],
  [40, "Kameratest · Från sadeln på Jackal", "Camera test · In the saddle of the Jackal"],
  [37, "Prologen · Från bensinmacken till mörkret", "Prologue · From the gas station to nightfall"],
];
const box = $("#lightbox"),
  strip = $(".strip");
let photos, index;
const browse = (shift) => {
  index = (index + shift + photos.length) % photos.length;
  const [id, sv, en] = photos[index];
  $("#lightbox img").src = "img/shot" + id + ".webp";
  $("#lightbox img").alt = $("#lightbox p").textContent = T(sv, en);
  $("#counter").textContent = index + 1 + " / " + photos.length;
};
function populate(list, holder) {
  holder.replaceChildren(
    ...list.map(([id, sv, en], i) => {
      const b = el("button"),
        caption = T(sv, en);
      b.append(pic((list === shots ? "thumb" : "shot") + id, list === shots ? caption : ""));
      if (list === work) b.append(el("span", caption));
      b.onclick = () => {
        photos = list;
        index = i;
        browse(0);
        box.showModal();
      };
      return b;
    }),
  );
}
function slide(direction) {
  const edge = strip.scrollWidth - strip.clientWidth;
  const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const pos = strip.scrollLeft;
  strip.scrollLeft =
    pos >= edge - 2 && direction > 0 ? 0 : pos < 2 && direction < 0 ? edge : pos + step * direction;
}
for (const [name, dir] of [
  ["back", -1],
  ["forward", 1],
]) {
  $("#gallery ." + name).onclick = () => slide(dir);
  $("#lightbox ." + name).onclick = () => browse(dir);
}
function swipe(node, fn) {
  let x, y;
  node.addEventListener(
    "touchstart",
    (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true },
  );
  node.addEventListener(
    "touchend",
    (e) => {
      const dx = x - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(y - e.changedTouches[0].clientY)) fn(Math.sign(dx));
    },
    { passive: true },
  );
}
swipe(box, browse);
box.onkeydown = (e) => {
  if (e.key === "ArrowRight") browse(1);
  if (e.key === "ArrowLeft") browse(-1);
};
for (const d of all("dialog")) {
  d.querySelector(".close").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target !== d || d === gaming) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  };
}
const tabs = all(".tabs button"),
  panels = all(".panels > section");
tabs.forEach((b, i) => {
  b.setAttribute("aria-controls", panels[i].id);
  b.onclick = () => {
    panels.forEach((p, j) => {
      p.hidden = i !== j;
      tabs[j].setAttribute("aria-pressed", i === j);
    });
  };
});
tabs[0].click();
const radioError = () => {
  $("#now").textContent = T("Kan inte spela låten", "Unable to play track");
};
$("#fm").onclick = () => $("#hit").click();
const gaming = $("#gaming");
// Escape is also the game's pause key. Only the close button should unload a run.
gaming.oncancel = (e) => e.preventDefault();
all(".play").forEach(
  (a) =>
    (a.onclick = (e) => {
      player.pause();
      if (e.ctrlKey || e.metaKey || e.shiftKey || matchMedia("(pointer:coarse)").matches) return;
      e.preventDefault();
      const frame = el("iframe");
      frame.id = "stage";
      frame.title = "The Long Rust";
      frame.allow = "autoplay; fullscreen; gamepad";
      frame.src = a.href;
      frame.onload = () => frame.contentWindow.focus();
      gaming.append(frame);
      gaming.showModal();
    }),
);
gaming.onclose = () => $("#stage")?.remove();
$("#full").onclick = async () => {
  const frame = $("#stage");
  if (!frame.requestFullscreen) return window.open("play/", "_blank", "noopener");
  try {
    await frame.requestFullscreen();
    frame.contentWindow.focus();
  } catch {
    frame.contentWindow.focus();
  }
};
const nav = $("#nav"),
  toggle = $("#menu"),
  langs = $("#choices"),
  language = $("#lang");
function collapse() {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", false);
  langs.hidden = true;
  language.setAttribute("aria-expanded", false);
}
toggle.onclick = () => {
  const open = !nav.classList.contains("open");
  collapse();
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
language.onclick = () => {
  const open = langs.hidden;
  collapse();
  langs.hidden = !open;
  language.setAttribute("aria-expanded", open);
};
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu,#lang")) collapse();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") collapse();
});
const links = Array.from(all("nav a"));
function active() {
  let current = links.findLast((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.32) || links[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = links.at(-1);
  links.forEach((a) =>
    a === current ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"),
  );
}
addEventListener("scroll", active, { passive: true });
addEventListener("resize", active);
const here = location.origin + location.pathname.replace(/index\.html$/, "");
const local =
  /^(localhost|127\.|192\.168\.|10\.|\[::1\])/.test(location.hostname) || location.protocol === "file:";
const address = local ? $('meta[property="og:url"]').content : here;
$("#local").hidden = !local;
$("#sharing input").value = address.includes("{{") ? "https://jin13377.github.io/long-rust/" : address;
$("#face").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent($("#sharing input").value);
$(".share").onclick = () => {
  $("#copy").textContent = T(SV.copy, EN.copy);
  $("#sharing").showModal();
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#sharing input").value);
    $("#copy").textContent = T("Kopierad", "Copied");
  } catch {
    $("#sharing input").select();
    document.execCommand("copy");
  }
};
if (/FBAN|FBAV|FB_IAB|Instagram|Messenger/.test(navigator.userAgent)) $("#inapp").style.display = "block";

const files = data("#files-data");
function localize() {
  $("#lang span").textContent = lang.toUpperCase();
  $("#radio img").alt = T(
    "Förarplatsen med bilradion och en zombie på motorhuven",
    "The driver's seat, radio and a zombie on the hood",
  );
  $("#keys img").alt = T("Pekskärmskontroller på en telefon", "Touch controls on a phone");
  for (const [selector, sv, en] of [
    [".share", "Dela", "Share"],
    [".back", "Föregående", "Previous"],
    [".forward", "Nästa", "Next"],
    [".close", "Stäng", "Close"],
    ["#menu", "Meny", "Menu"],
  ]) {
    all(selector).forEach((b) => b.setAttribute("aria-label", T(sv, en)));
  }
  populate(shots, strip);
  populate(work, $(".devpics"));
  for (const b of all(".fetch")) {
    const file = files[b.id];
    b.closest("article").hidden = !file;
    if (!file) continue;
    $("#" + b.id + "-meta").textContent = file.label;
    b.href = file.url;
  }
  if (!Object.keys(files).length) {
    // nothing to fetch on this host: do not promise it
    $(".cover a[href='#download']").hidden = true;
    $("nav a[href='#download']").textContent = $("#download h2").textContent = T("Spela", "Play");
  }
  active();
}
all("[data-lang]").forEach(
  (b) =>
    (b.onclick = () => {
      lang = b.dataset.lang;
      try {
        localStorage.setItem("longrust_lang", lang);
      } catch {}
      fill();
      language.focus();
    }),
);
try {
  if (localStorage.getItem("longrust_lang") === "en") lang = "en";
} catch {}
fill();
