/* Texte in zwei Sprachen. Reihenfolge in Projekttexten: [Englisch, Deutsch] */
const TEXTS = {
  en: {
    rights:
      "© 2026 Jennifer Brunner and the credited photographers. All images, photos and graphics on this website are protected by copyright. They may not be copied, downloaded, reused, edited, published or used commercially without prior written permission.",
    ytNote:
      'The trailer is hosted on YouTube. It only loads after you click. YouTube/Google may then receive data such as your IP address and set cookies. More in the <a href="datenschutz.html#youtube">privacy policy</a>.',
    nWork: "WORK",
    nAbout: "ABOUT",
    nContact: "CONTACT",

    svc: "SKILLS",
    s1: "<h3>Brand Identity &amp; Strategy</h3><ul><li>Brand Strategy</li><li>Brand Identity &amp; Logo</li><li>Naming</li><li>Packaging</li></ul>",
    s2: "<h3>Content Creation</h3><ul><li>Content Strategy</li><li>Social Media &amp; Campaigns</li><li>Art Direction</li><li>Photography</li></ul>",
    s3: "<h3>Film &amp; Motion</h3><ul><li>Commercials &amp; Music Videos</li><li>Concept &amp; Storyboard</li><li>Editing</li><li>Motion Design</li></ul>",
    s4: "<h3>Visual Creation</h3><ul><li>Album Artwork</li><li>Editorial Design</li><li>Typography &amp; Illustration</li><li>Poster, Print &amp; Merch</li></ul>",
    ai: "<h3>I’m Jennie</h3><p class='bal'>I study communication design in my fifth semester at HTW Berlin. Why did my parents always spend so much money when they took me shopping? Because even as a kid I always reached for the prettier packaging. I was drawn to the whole world of a brand, the colours, the ads, the shop and even the bag you walk out with. Back then I was the perfect victim of good branding. Today I want to create that feeling myself.</p><p class='ab-ko notranslate' lang='ko' translate='no'>한국을 방문했을 때 사람들의 따뜻함과 디자인 문화, 그리고 그 다양함에 깊은 인상을 받았습니다. 음악과 영화, 브랜드까지 이렇게 많은 분야에서 디자인을 필요로 하고 아끼는 모습을 보며, 독일에서는 느껴보지 못한 완전히 새로운 문이 한국에서 열려 있다는 것을 알게 되었습니다. 그 문을 두드리고 싶습니다. 한국에서 배우고, 함께 만들어 가고 싶습니다.</p>",
    mYear: "Year",
    mCat: "Category",
    mCtx: "Context",
    mRole: "Role",
    mSw: "Software",
    mSrv: "Services",
    cSub: "Let's connect!",
    fName: "Name",
    fMail: "Email",
    fFrom: "Where are you from?",
    fOrg: "Company (optional)",
    fMsg: "Your message",
    fOk: 'I agree that my details will be used to answer my inquiry. More in the <a href="datenschutz.html#kontakt">privacy policy</a>.',
    fSend: "Send",
    sending: "Sending …",
    sent: "Thank you! Your message has been sent.",
    fail: "That didn't work. Your email program will open instead.",
    missing: "Please fill in the highlighted fields.",
    back: "Back to overview",
    all: "All",
    soon: "Projects in this category are coming soon.",
    prev: "Previous project",
    next: "Next project",
    expo: "Exhibition view",
    swipeClick: "Swipe or click →",
    openTool: "Open tool",
    play: "Load YouTube video",
  },
  de: {
    rights:
      "© 2026 Jennifer Brunner und die genannten Fotograf*innen. Alle auf dieser Website gezeigten Bilder, Fotos und Grafiken sind urheberrechtlich geschützt. Sie dürfen ohne vorherige schriftliche Genehmigung nicht kopiert, heruntergeladen, weiterverwendet, bearbeitet, veröffentlicht oder kommerziell genutzt werden.",
    ytNote:
      'Der Trailer liegt bei YouTube. Er wird erst nach deinem Klick geladen. Dabei können Daten wie deine IP-Adresse an YouTube/Google übertragen und Cookies gesetzt werden. Mehr in der <a href="datenschutz.html#youtube">Datenschutzerklärung</a>.',
    nWork: "ARBEITEN",
    nAbout: "ÜBER MICH",
    nContact: "KONTAKT",

    svc: "SKILLS",
    s1: "<h3>Brand Identity &amp; Strategy</h3><ul><li>Markenstrategie</li><li>Markenidentität &amp; Logo</li><li>Naming</li><li>Verpackung</li></ul>",
    s2: "<h3>Content Creation</h3><ul><li>Content-Strategie</li><li>Social Media &amp; Kampagnen</li><li>Art Direction</li><li>Fotografie</li></ul>",
    s3: "<h3>Film &amp; Motion</h3><ul><li>Werbefilm &amp; Musikvideos</li><li>Konzept &amp; Storyboard</li><li>Schnitt</li><li>Motion Design</li></ul>",
    s4: "<h3>Visual Creation</h3><ul><li>Albumcover</li><li>Editorial Design</li><li>Typografie &amp; Illustration</li><li>Plakat, Print &amp; Merch</li></ul>",
    ai: "<h3>Ich bin Jennie</h3><p class='bal'>Ich studiere Kommunikationsdesign im 5. Semester an der HTW Berlin. Warum meine Eltern früher beim Einkaufen mit mir so viel Geld ausgeben mussten? Weil ich schon als Kind immer zur schöneren Verpackung gegriffen habe. Mich hat die ganze Welt einer Marke angezogen, die Farben, die Werbung, der Laden und sogar die Tüte, mit der man danach rausgeht. Damals war ich das perfekte Opfer von gutem Branding. Heute will ich dieses Gefühl selbst gestalten.</p><p class='ab-ko notranslate' lang='ko' translate='no'>한국을 방문했을 때 사람들의 따뜻함과 디자인 문화, 그리고 그 다양함에 깊은 인상을 받았습니다. 음악과 영화, 브랜드까지 이렇게 많은 분야에서 디자인을 필요로 하고 아끼는 모습을 보며, 독일에서는 느껴보지 못한 완전히 새로운 문이 한국에서 열려 있다는 것을 알게 되었습니다. 그 문을 두드리고 싶습니다. 한국에서 배우고, 함께 만들어 가고 싶습니다.</p>",
    mYear: "Jahr",
    mCat: "Kategorie",
    mCtx: "Kontext",
    mRole: "Rolle",
    mSw: "Software",
    mSrv: "Leistungen",
    cSub: "Let's connect!",
    fName: "Name",
    fMail: "E-Mail",
    fFrom: "Woher kommst du?",
    fOrg: "Unternehmen (optional)",
    fMsg: "Deine Nachricht",
    fOk: 'Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verwendet werden. Mehr dazu in der <a href="datenschutz.html#kontakt">Datenschutzerklärung</a>.',
    fSend: "Senden",
    sending: "Wird gesendet …",
    sent: "Danke! Deine Nachricht wurde gesendet.",
    fail: "Das hat nicht geklappt. Stattdessen öffnet sich dein E-Mail-Programm.",
    missing: "Bitte fülle die markierten Felder aus.",
    back: "Zurück zur Übersicht",
    all: "Alle",
    soon: "Projekte in dieser Kategorie folgen bald.",
    prev: "Letztes Projekt",
    next: "Nächstes Projekt",
    expo: "Ausstellungsansicht",
    swipeClick: "Swipe oder klicken →",
    openTool: "Tool öffnen",
    play: "YouTube-Video laden",
  },
};

/* Bilder und Videos: u = Datei, r = Seitenverhältnis, v = Video, p = Vorschaubild, ph = grauer Platzhalter */
const MEDIA = {
  person1_01: { u: "person1_01.jpg", r: 0.6665 },
  person1_02: { u: "person1_02.jpg", r: 0.6665 },
  person1_03: { u: "person1_03.jpg", r: 0.6665 },
  person1_04: { u: "person1_04.jpg", r: 0.6665 },
  person1_05: { u: "person1_05.jpg", r: 0.6665 },
  person2_01: { u: "person2_01.jpg", r: 0.6665 },
  person2_02: { u: "person2_02.jpg", r: 0.6665 },
  person2_03: { u: "person2_03.jpg", r: 0.6665 },
  person2_04: { u: "person2_04.jpg", r: 0.6665 },
  person2_05: { u: "person2_05.jpg", r: 0.6665 },
  IMG_1069: { u: "IMG_1069.jpg", r: 1.3333 },
  IMG_1073: { u: "IMG_1073.jpg", r: 0.75 },
  bb_plakat: { u: "bb-plakat.jpg", r: 0.7072 },
  bb_02: { u: "bb_02.jpg", r: 1.5631 },
  ph_01: { u: "ph_01.jpg", r: 0.6665 },
  ph_02: { u: "ph_02.jpg?v=2", r: 0.6665 },
  ph_03: { u: "ph_03.jpg", r: 0.6665 },
  mm_v: { u: "muellmaxxing.mp4", r: 1.7778, v: 1, p: "muellmaxxing.jpg" },
  mag_v: { u: "magazin.mp4", r: 1.7778, v: 1, p: "magazin.jpg" },
  mag_cov: { u: "mag-cover.jpg", r: 0.7075 },
};

/* Kategorien (hide = nur intern, nicht als Filter sichtbar) */
const CATEGORIES = [
  { n: ["Brand", "Brand"] },
  { n: ["Editorial", "Editorial"] },
  { n: ["Photography", "Fotografie"] },
  { n: ["Poster", "Plakat"] },
  { n: ["Motion", "Motion"] },
  { hide: 1, n: ["Web", "Web"] },
  { hide: 1, n: ["Props", "Requisiten"] },
  { hide: 1, n: ["Brand Campaign", "Markenkampagne"] },
  { hide: 1, n: ["Art Direction", "Art Direction"] },
  { n: ["Print", "Print"] },
];

/* Projekte: o = Reihenfolge, pr/iy/ph/fs/hv/vs/hd = Art der Projektseite */
const PROJECTS = [
  {
    n: "Props Babylon Berlin",
    cs: "bb",
    t: [6, 9],
    pr: 1,
    o: 3,
    y: 2026,
    ro: [
      "Type design, concept, layout, print, photography",
      "Schriftentwicklung, Konzept, Layout, Print, Fotografie",
    ],
    sw: "Illustrator, InDesign, Photoshop",
    im: "bb_02",
    st: ["bb_plakat"],
    bg: "#efe3c8",
    fg: "#000",
    d: [
      [
        "For the fifth season of the series Babylon Berlin, we created graphic props for the KPD district office of the character Liselotte Storch. We worked in collaboration with Schein Kollektiv, a company that produces graphic props for productions such as The Hunger Games and Babylon Berlin.",
        "Our task was to design various documents and printed materials that would fit convincingly into the historical setting shortly before the Nazi seizure of power in 1933. The main challenge was to make the props look new and well preserved while still conveying the characteristic historical and old-fashioned aesthetic of the period.",
      ],
      [
        "Für die fünfte Staffel der Serie Babylon Berlin haben wir grafische Requisiten für das KPD-Bezirksbüro der Figur Liselotte Storch gestaltet. Dabei haben wir mit Schein Kollektiv zusammengearbeitet, einem Unternehmen, das grafische Requisiten für Produktionen wie Die Tribute von Panem und Babylon Berlin herstellt.",
        "Unsere Aufgabe war es, verschiedene Dokumente und Drucksachen zu gestalten, die sich überzeugend in das historische Setting kurz vor der Machtergreifung 1933 einfügen. Die größte Herausforderung bestand darin, die Requisiten neu und gut erhalten wirken zu lassen und trotzdem die typische historische, altmodische Ästhetik der Zeit zu vermitteln.",
      ],
    ],
  },
  {
    n: "Inyeon",
    t: [1, 9],
    iy: 1,
    cs: "iy",
    o: 6,
    y: 2026,
    fr: [
      "Three-hour exercise to develop a handful of layouts",
      "Dreistündige Übung, um eine Handvoll Layouts zu entwickeln",
    ],
    ro: [
      "Concept, text, layout,<br>photography, print",
      "Konzept, Text, Layout,<br>Fotografie, Print",
    ],
    sw: "InDesign, Photoshop, Lightroom",
    st: ["iy_cover"],
    bg: "#acb6be",
    fg: "#000",
    d: [
      [
        "This project was an exercise for a bigger editorial project, where we had three hours to design a week from our lives in at least twelve layouts.\\nI included it in my portfolio to give insight into my personal experiences.",
      ],
      [
        "Dieses Projekt war eine Übung für ein größeres Editorial-Projekt: Wir hatten drei Stunden Zeit, eine Woche aus unserem Leben in mindestens zwölf Layouts zu gestalten.\\nIch habe es in mein Portfolio aufgenommen, um Einblick in meine persönlichen Erfahrungen zu geben.",
      ],
    ],
  },
  {
    n: "Dasein",
    t: [2],
    ph: 1,
    o: 5,
    y: 2025,
    fr: [
      "End-of-semester submission, photography course, 2 weeks",
      "Endsemesterabgabe, Fotografiekurs, Zeitraum 2 Wochen",
    ],
    ro: ["Photographer, communication", "Fotografin, Kommunikation"],
    sw: "Lightroom",
    st: ["person2_03"],
    im: "person2_03",
    hero: "IMG_1069",
    bg: "#000",
    fg: "#fff",
    d: [
      [
        "Hospice is not only a place of farewell.\\nIt is a place where we encounter life: openly, honestly, and without restraint.\\nMrs. F. and Mr. S. showed me what that truly means. They fill their days with humor and warmth, finding joy in life even during the most difficult moments.",
        "Mr. S. once said, “Sometimes I still hope that something in my mind will click and that everything will be alright again.” Four days later, he passed away.\\nSome words stay with us. So do some people. They remind us how fragile life is and how beautiful it can be when we are still able to feel it.",
      ],
      [
        "Das Hospiz ist nicht nur ein Ort des Abschieds.\\nEs ist ein Ort, an dem wir dem Leben begegnen: offen, ehrlich und ohne Zurückhaltung.\\nFrau F. und Herr S. haben mir gezeigt, was das wirklich bedeutet. Sie füllen ihre Tage mit Humor und Wärme und finden selbst in den schwersten Momenten Freude am Leben.",
        "Herr S. sagte einmal: „Manchmal hoffe ich noch, dass in meinem Kopf etwas klick macht und alles wieder gut wird.“ Vier Tage später ist er gestorben.\\nManche Worte bleiben. Manche Menschen auch. Sie erinnern uns daran, wie zerbrechlich das Leben ist und wie schön es sein kann, solange wir es noch spüren.",
      ],
    ],
  },
  {
    n: "Editorial Shoot",
    t: [2],
    o: 7,
    fs: 1,
    y: 2025,
    fr: ["Semester project, photography", "Semesterprojekt Fotografie"],
    sw: "Lightroom",
    ro: ["Photographer, concept", "Fotografin, Konzept"],
    st: ["ph_02"],
    bg: "#ddd",
    fg: "#000",
    d: [
      [
        "In collaboration with a fashion designer and model, I conceptualized and produced the editorial shoot. As art director and photographer, I developed the visual concept, directed the models and established the project's overall aesthetic.",
        "Drawing on Berlin's nightlife, Joe Strassner and the opulent sensuality of the 1920s, the series explores femininity as confident, playful and self-determined. The imagery portrays women who embrace their sexuality and sensuality for themselves rather than for the gaze of others.",
      ],
      [
        "In Zusammenarbeit mit einer Modedesignerin und einem Model habe ich das Editorial-Shooting konzipiert und produziert. Als Art Director und Fotografin habe ich das visuelle Konzept entwickelt, die Models angeleitet und die Gesamtästhetik des Projekts geprägt.",
        "Inspiriert vom Berliner Nachtleben, von Joe Strassner und der opulenten Sinnlichkeit der 1920er-Jahre erkundet die Serie Weiblichkeit als selbstbewusst, verspielt und selbstbestimmt. Die Bilder zeigen Frauen, die ihre Sexualität und Sinnlichkeit für sich selbst leben und nicht für den Blick anderer.",
      ],
    ],
  },
  {
    n: "Heim",
    t: [2],
    o: 8,
    hd: "ph_03",
    bg: "#ddd",
    fg: "#000",
    d: ["Preview – this project will be uploaded soon.", "Vorschau – dieses Projekt wird bald hochgeladen."],
  },
  {
    n: "Trenn dich",
    nm: ["Trash ABC", "Müll ABC"],
    cs: "td",
    t: [3, 4, 0],
    o: 1,
    y: 2026,
    ro: [
      "Concept, strategy, programming, presentation",
      "Konzept, Strategie, Programmieren, Vortrag",
    ],
    sw: "Visual Studio Code",
    tool: "bsr-tool.html",
    st: ["mm_v"],
    bg: "#efe9dc",
    fg: "#000",
    d: [
      [
        "For the BSR, Berlin's city cleaning service, we developed a fictional campaign that aims to raise awareness of waste separation, especially among young people, for whom it will matter more and more as climate change and global warming become increasingly urgent.",
        "At its heart is a generative tool built on the principle of a trash alphabet, which turns words into posters and social media posts. Our vision is for the tool to live on the BSR website, where people from all over Berlin can submit their own ideas and statements, often drawn from youth slang and wordplay around trash and recycling. It can get playful: the name of someone you would happily throw out, or terms like Trash Out instead of Crash Out, Trennungsgrund or Glass Skin.",
        "The tool works with five separate waste categories, including glass, where the sorting rules have become stricter this year, packaging and organic waste.",
      ],
      [
        "Für die BSR, die Berliner Stadtreinigung, haben wir eine fiktive Kampagne entwickelt, die vor allem junge Menschen für Mülltrennung sensibilisieren soll – ein Thema, das durch Klimawandel und Erderwärmung immer wichtiger wird.",
        "Herzstück ist ein generatives Tool nach dem Prinzip eines Müll-Alphabets, das Wörter in Plakate und Social-Media-Posts verwandelt. Unsere Vision: Das Tool lebt auf der BSR-Website, und Menschen aus ganz Berlin reichen eigene Ideen und Statements ein, oft aus Jugendsprache und Wortspielen rund um Müll und Recycling. Das darf auch verspielt sein: der Name von jemandem, den man gern entsorgen würde, oder Begriffe wie Trash Out statt Crash Out, Trennungsgrund oder Glass Skin.",
        "Das Tool arbeitet mit fünf getrennten Abfallkategorien, darunter Glas, bei dem die Trennregeln dieses Jahr strenger geworden sind, Verpackungen und Bioabfall.",
      ],
    ],
    nt: [
      "Short-term project week in the fifth semester, in collaboration with Philine Krüger. Made in three days.",
      "Kurzprojektwoche im fünften Semester, in Zusammenarbeit mit Philine Krüger. Entstanden in drei Tagen.",
    ],
  },
  {
    n: "Infektionskrankheiten",
    nm: ["Infectious Diseases", "Infektionskrankheiten"],
    cs: "mg",
    t: [1, 9],
    o: 4,
    y: 2025,
    fm: ["Magazine", "Magazin"],
    ro: ["Layout, print, concept", "Layout, Print, Konzept"],
    sw: "InDesign",
    vs: "mag_v",
    st: ["mag_cov"],
    bg: "#f5bfd9",
    fg: "#000",
    d: [
      [
        "For our end-of-semester project, we were asked to design a magazine or book around a given text. We chose infectious diseases, a subject that reaches far beyond hospitals and clinics.",
        "The magazine explains, in plain language, what infections are, how they spread, which diseases have shaped history and how we can protect ourselves. Bold typography, pink and black and a mix of photography and illustration are meant to make the topic inviting: something to leaf through with curiosity, not fear.",
      ],
      [
        "Für unser Endsemesterprojekt sollten wir zu einem vorgegebenen Text ein Magazin oder Buch gestalten. Wir haben uns für Infektionskrankheiten entschieden, ein Thema, das weit über Krankenhäuser und Kliniken hinausgeht.",
        "Das Magazin erklärt in einfacher Sprache, was Infektionen sind, wie sie sich verbreiten, welche Krankheiten Geschichte geschrieben haben und wie wir uns schützen können. Kräftige Typografie, Pink und Schwarz und eine Mischung aus Fotografie und Illustration sollen das Thema einladend machen: zum neugierigen Durchblättern, nicht zum Fürchten.",
      ],
    ],
    nt: [
      "End-of-semester project, in partnership with Marlene Müller, supervised by Prof. Jürgen Huber.",
      "Endsemesterprojekt, in Partnerschaft mit Marlene Müller, unter Betreuung von Prof. Jürgen Huber.",
    ],
  },
  {
    n: "NO.72",
    nm: ["No. 72", "No. 72"],
    t: [0],
    cs: "no",
    o: 6.5,
    y: 2026,
    ro: ["Brand strategy,<br>corporate design", "Markenstrategie,<br>Corporate Design"],
    st: ["no72"],
    bg: "#ececec",
    fg: "#000",
    d: ["Brand identity for private sidecar rides in Berlin", "Markenidentität für private Gespann-Ausfahrten in Berlin"],
  },
];
Object.assign(MEDIA, {
  iy_cover: { u: "inyeon-p01.jpg", r: 0.705 },
  no72: { u: "no72-sammlung-fenster.jpg", r: 1717 / 2576 },
});
/* Fehlt die deutsche Fassung, wird die englische angezeigt */
PROJECTS.forEach(p =>
  ["d", "nt", "fr", "ro", "fm"].forEach(k => {
    if (Array.isArray(p[k]) && p[k].length === 1) p[k].push(p[k][0]);
  }),
);

/* Falls Bilder/Videos doch in einem Unterordner liegen (z. B. fs/), werden sie dort gesucht. */
document.addEventListener(
  "error",
  e => {
    const el = e.target;
    if (!el || !/^(IMG|VIDEO)$/.test(el.tagName)) return;
    const src = el.getAttribute("src");
    if (!src || /^(https?:|data:|blob:)/.test(src)) return;
    const dirs = ["fs/", "im/", "media/", "media/fs/", "media/im/"],
      k = +(el.dataset.fb || 0);
    if (k >= dirs.length) return;
    el.dataset.fb = k + 1;
    el.setAttribute("src", dirs[k] + src.split("/").pop());
  },
  true,
);

const placeholderTile = n => `<div class="phc"><span>${n}</span></div>`;
const $ = s => document.querySelector(s);
let lang = "en",
  lastCat = null;
const langIndex = () => (lang === "de" ? 1 : 0),
  categoryName = i => CATEGORIES[i].n[langIndex()],
  tags = p =>
    p.t
      .filter(i => !CATEGORIES[i].hide)
      .map(categoryName)
      .join(", "),
  T = k => TEXTS[lang][k];

let activeCategory = null,
  catOpen = false;
function workCard(p, n, i) {
  const m = p.st && MEDIA[p.st[0]],
    ar = m ? m.r : [3 / 4, 1, 4 / 3, 4 / 5][i % 4];
  const media = m
    ? m.ph
      ? placeholderTile(pn(p))
      : m.v
        ? `<video src="${m.u}" poster="${m.p || ""}" autoplay muted loop playsinline preload="auto"></video>`
        : `<img src="${m.u}" alt="${pn(p)}" loading="lazy" draggable="false">`
    : `<div class="mph" style="background:${p.bg};color:${p.fg}"><span>${pn(p)}</span></div>`;
  return {
    ar,
    html: `<a class="mc" href="#work/${n}"><div class="mm" style="aspect-ratio:${ar}">${media}</div><div class="mt"><b>${pn(p)}</b><span>${meta(p)}</span></div></a>`,
  };
}
function work() {
  {
    const ops = [null, ...CATEGORIES.map((_, i) => i).filter(i => !CATEGORIES[i].hide)]
        .map(
          (i, j) =>
            `<a style="--i:${j}" href="#work${i == null ? "" : "/cat/" + (i + 1)}"${(i == null ? activeCategory == null : activeCategory === i) ? ' aria-current="true"' : ""}>${i == null ? T("all") : categoryName(i)}</a>`,
        )
        .join(""),
      ce = $("#cats");
    ce.innerHTML = `<button type="button" class="ctog" aria-expanded="${catOpen}">${T("cats")}<i aria-hidden="true"></i></button><div class="copts">${ops}</div>`;
    ce.classList.toggle("open", catOpen);
    ce.querySelector(".ctog").onclick = () => {
      catOpen = !catOpen;
      ce.classList.toggle("open", catOpen);
      ce.querySelector(".ctog").setAttribute("aria-expanded", catOpen);
    };
  }
  if (activeCategory == null) {
    fisheye();
    return;
  }
  const list = PROJECTS.map((p, i) => [p, i + 1])
    .filter(([p]) => p.st && MEDIA[p.st[0]] && ORDER.includes(p.n) && p.t.includes(activeCategory))
    .sort((a, b) => (a[0].o || 99) - (b[0].o || 99) || a[1] - b[1]);
  const rows = [];
  for (let i = 0; i < list.length; i += 4) rows.push(list.slice(i, i + 4));
  let n = 0;
  const html = rows
    .map(row => {
      const cards = row.map(([p, k]) => ({ ...workCard(p, k, n++), r: MEDIA[p.st[0]].v ? 1.5 : MEDIA[p.st[0]].r })),
        sum = cards.reduce((a, c) => a + c.r, 0);
      return `<div class="jrow" style="max-width:calc(${sum.toFixed(3)} * 40vh + ${(cards.length - 1) * 3}vw)">${cards.map(c => `<div style="flex:${c.r} 1 0">${c.html}</div>`).join("")}</div>`;
    })
    .join("");
  $("#stream").innerHTML = rows.length
    ? `<div class="mas2">${html}</div>`
    : `<p class="msoon">${T("soon")}</p>`;
  document.querySelectorAll("#stream .mc").forEach((e, i) => {
    e.style.setProperty("--d", (i % 8) * 0.06 + "s");
  });
}

/* Work · All: eine Spalte, Fisheye-Scroll – Bilder ploppen in der Mitte stark auf und schrumpfen beim Wegscrollen */
const ORDER = ["NO.72", "Trenn dich", "Props Babylon Berlin", "Infektionskrankheiten", "Dasein", "Inyeon", "Editorial Shoot"];
let feRaf = 0;
function fisheye() {
  const items = ORDER.map(n => {
    const i = PROJECTS.findIndex(p => p.n === n);
    return i < 0 ? null : [PROJECTS[i], i + 1];
  }).filter(x => x && MEDIA[x[0].st[0]]);
  const media = ([p]) => {
    const m = MEDIA[p.st[0]];
    return m.ph
      ? placeholderTile(pn(p))
      : m.v
        ? `<video src="${m.u}" poster="${m.p || ""}" autoplay muted loop playsinline preload="auto"></video>`
        : `<img src="${m.u}" alt="${pn(p)}" draggable="false">`;
  };
  $("#stream").innerHTML =
    `<div class="fe" id="fe"><div class="fe-st" id="fest">${items.map((x, k) => `<a class="fe-i" href="#work/${x[1]}" data-r="${MEDIA[x[0].st[0]].r || 1.5}">${media(x)}</a>`).join("")}
 <p class="fe-cap" id="fecap"></p><ol class="fe-n">${items.map((x, k) => `<li><a href="#work/${x[1]}">${pn(x[0])}</a></li>`).join("")}</ol></div></div>`;
  const fe = $("#fe"),
    st = $("#fest"),
    els = [...st.querySelectorAll(".fe-i")],
    names = [...st.querySelectorAll(".fe-n li")];
  const erf = x => {
    const t = 1 / (1 + 0.3275911 * Math.abs(x)),
      y =
        1 -
        ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
          t *
          Math.exp(-x * x);
    return x < 0 ? -y : y;
  };
  let V = [],
    H = 0,
    W = 0,
    hh = 0,
    range = 0;
  const KMIN = 0.16,
    KMAX = 1.85;
  function layout() {
    const hd = document.querySelector("header");
    hh = hd ? hd.offsetHeight : 90;
    document.documentElement.style.setProperty("--hh", hh + "px");
    st.style.top = hh + "px";
    st.style.height = innerHeight - hh + "px";
    H = Math.max(300, innerHeight - hh);
    W = st.clientWidth || innerWidth;
    const mob = innerWidth < 800,
      maxW = mob ? (W - 32) / KMAX : W * 0.42,
      gap = H * 0.035;
    let y = 0;
    V = els.map(e => {
      const r = +e.dataset.r;
      let h = mob ? (H - 70) / KMAX : H * 0.5,
        w = h * r;
      if (w > maxW) {
        w = maxW;
        h = w / r;
      }
      const o = { top: y, h, w };
      y += h + gap;
      return o;
    });
    const c0 = V[0].top + V[0].h / 2,
      cl = V[V.length - 1].top + V[V.length - 1].h / 2;
    range = cl - c0;
    fe.style.height = H + range + "px";
    V.c0 = c0;
  }
  function frame() {
    feRaf = 0;
    if (!document.body.contains(fe)) return;
    const s = Math.min(range, Math.max(0, hh - fe.getBoundingClientRect().top)),
      focus = V.c0 + s,
      sig = H * 0.27;
    const Rf = x => KMIN * x + (((KMAX - KMIN) * sig * Math.sqrt(Math.PI)) / 2) * erf(x / sig);
    let best = 0,
      bd = 1e9;
    V.forEach((v, i) => {
      const t = H / 2 + Rf(v.top - focus),
        b = H / 2 + Rf(v.top + v.h - focus),
        k = (b - t) / v.h,
        e = els[i];
      e.style.transform = `translate3d(0,${t.toFixed(1)}px,0) scale(${k.toFixed(4)})`;
      e.style.width = v.w + "px";
      e.style.height = v.h + "px";
      e.style.zIndex = Math.round(k * 100);
      e.style.setProperty("--k", (1 / k).toFixed(3));
      e.style.opacity = b < -20 || t > H + 20 ? 0 : 1;
      const d = Math.abs(v.top + v.h / 2 - focus);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    names.forEach((n, i) => n.classList.toggle("on", i === best));
    els.forEach((e, i) => e.classList.toggle("on", i === best));
    {
      const cp = document.getElementById("fecap"),
        it = items[best];
      if (cp && it && cp.dataset.i != best) {
        cp.dataset.i = best;
        cp.innerHTML = `<b>${pn(it[0])}</b><span>${meta(it[0])}</span>`;
      }
    }
  }
  const req = () => {
    if (!feRaf) feRaf = requestAnimationFrame(frame);
  };
  scrollTo(0, 0);
  layout();
  frame();
  requestAnimationFrame(() => {
    layout();
    frame();
  });
  if (!window.feBound) {
    window.feBound = 1;
    addEventListener(
      "scroll",
      () => {
        window.feReq && window.feReq();
      },
      { passive: true },
    );
    addEventListener("resize", () => {
      window.feLay && window.feLay();
    });
  }
  window.feReq = req;
  window.feLay = () => {
    if (document.body.contains(fe)) {
      layout();
      req();
    }
  };
}

function project(k) {
  const p = PROJECTS[k - 1],
    all = PROJECTS.map((_, i) => i + 1)
      .filter(i => (PROJECTS[i - 1].st && ORDER.includes(PROJECTS[i - 1].n)) || i === k)
      .sort((a, b) => (PROJECTS[a - 1].o || 99) - (PROJECTS[b - 1].o || 99) || a - b),
    inC = lastCat != null && p.t.includes(lastCat),
    l = inC ? all.filter(i => PROJECTS[i - 1].t.includes(lastCat)) : all,
    ix = l.indexOf(k),
    pr = l[(ix - 1 + l.length) % l.length],
    nx = l[(ix + 1) % l.length],
    back = backBtn(inC ? `#work/cat/${lastCat + 1}` : "#work");
  $("#project").innerHTML = p.cs
    ? caseStudy(p, ix, l, pr, nx)
    : p.fs
      ? fashion(p, back, ix, l, pr, nx)
      : p.vs
        ? `<div class="proj full">${back}${head(p, ix, l, `<video src="${MEDIA[p.vs].u}" poster="${MEDIA[p.vs].p}" autoplay muted loop playsinline></video>`)}${p.after ? `<div class="aftw"><img class="zoom" src="${p.after}" alt="${pn(p)}" loading="lazy"></div>` : ""}${l.length > 1 ? `<div class="pn"><a href="#work/${pr}">${T("prev")}</a><a href="#work/${nx}">${T("next")}</a></div>` : ""}</div>`
        : p.hd
            ? `<div class="proj full">${back}${head(p, ix, l, MEDIA[p.hd].ph ? placeholderTile(pn(p)) : `<img class="zoom" src="${MEDIA[p.hd].u}" alt="${pn(p)}">`)}${l.length > 1 ? `<div class="pn"><a href="#work/${pr}">${T("prev")}</a><a href="#work/${nx}">${T("next")}</a></div>` : ""}</div>`
            : p.ph
                ? photo(p, back, ix, l, pr, nx)
                : `<div class="proj full">${back}${head(p, ix, l, placeholderTile(pn(p)))}</div>`;
  document.fonts.ready.then(() => (csBalance(), csBig()));
  document.querySelectorAll("#project .cs-ds img").forEach(im => (im.parentNode.onclick = () => lightbox(im)));
}
/* Fallstudie (Trenn dich): Text im linken Drittel, Medien rechtsbündig, gleiche Abstände */
const CS_TD = {
  ctx: "<span class='cs-mw'>Kurzzeitprojektwoche im 5.\u00a0Semester,</span> zusammen mit Philine\u00a0Krüger",
  sw: "Visual Studio Code, Claude\u00a0Code",
  hero: ["bsr-unsorted", 0.7492, "", "eager"],
  pitch: ["film:bsr-aufruf", 16 / 9, "", "film", "Pitch Video"],
  s: [
    { h: "Aufgabe", p: ["In der Kurzzeitprojektwoche hatten wir fünf Tage Zeit, um ein typografisches, generatives Tool zu programmieren. Bei uns lief es andersherum als üblich. Erst haben wir das Tool gebaut, danach haben wir einen Anwendungsfall und eine Marketingstrategie entwickelt."],
      days: ["Codes ausprobieren", "Erster Prototyp", "Code ausarbeiten", "Kampagne entwickeln", "Präsentation"],
      p2: ["Am Anfang habe ich einen gehäkelten Apfel nachgebaut. Daraus ist ein ABC aus Obst entstanden, A wie Apfel, B wie Birne."],
      m: "quad", items: [["bsr-strick.jpg", 4 / 3], ["bsr-typo.jpg", 4 / 3, "", "dark"], ["bsr-apfel.jpg", 4 / 3], ["bsr-hello", 4 / 3]] },
    { h: "Neuer Look", p: ["Statt gehäkelt haben wir uns dann für Linolschnitt entschieden. Er wirkt grob und kräftig, und seine Farben mischen sich, wenn man sie übereinander druckt. Genau das passiert auch im Tool. Jeder Buchstabe legt sich über den vorherigen, bis aus Rot, Grün und Gelb Braun wird. Die Grafiken haben wir mit Claude entwickelt. Sie landen jedes Mal an einer anderen Stelle."],
      m: "pair", items: [["bsr-abc", 4 / 3], ["bsr-obst-abc.jpg", 990 / 1400]] },
    { h: "Wofür?", p: ["Danach haben wir überlegt, wo das Tool hinpasst, zum Beispiel zu Supermärkten oder zu Nahrungsergänzungsmitteln. Am Ende kamen wir auf die BSR, weil ihre Kampagnen in ganz Berlin für ihren Wortwitz bekannt sind."],
      m: "why", items: [["bsr-eimer.jpg", 416 / 554], ["bsr-notizen.jpg", 1400 / 1204], ["bsr-storyboard.jpg", 1400 / 965]] },
    { h: "5 Kategorien", p: ["Aus dem Obst wurden fünf Kategorien, eine für jede Tonne. Das sind Glas, Papier, Bio, Wertstoffe und Restmüll. Je mehr man tippt, desto mehr wird alles zu einer braunen Masse, die man nicht mehr trennen kann. Genau so ist es mit Müll in der falschen Tonne."],
      m: "posters", items: [["bsr-p-trashout", 0.75], ["bsr-p-glassskin", 0.75], ["bsr-p-muellmaxing", 0.75], ["bsr-p-muellabfuck", 0.75]] },
    { h: "Das Plakat", p: ["Das Tool ist vor allem für junge Leute gedacht. Sie sollen Jugendsprache mit Müllbegriffen verbinden und so ihre eigenen Sprüche für den Berliner Stadtraum schreiben. Deshalb ist das Plakat so simpel wie möglich. Es hat nur eine Überschrift und nur Großbuchstaben, damit man es im Vorbeigehen lesen kann."],
      m: "big", big: ["TRASH OUT", "INSTEAD OF", "CRASH OUT"] },
    { h: "Konfigurator", p: ["Am Anfang konnte man viel zu viel einstellen, sogar eine zweite Textur aus Häkelgrafiken. Also haben wir aussortiert, passend zum Thema. Jetzt wählt man nur noch Wort, Tonne und Format. Das Ergebnis speichert man als Foto oder als Video für Social Media. Gedruckt werden die Plakate am Ende auf Recyclingpapier, daher kommt auch der beige Hintergrund."],
      m: "ba", items: [["bsr-konf-vorher.jpg", 718 / 1200, "Vorher"], ["bsr-konf-nachher.jpg", 622 / 1200, "Nachher"]] },
    { h: "Pitch", p: ["Das Tool läuft auf der Website der BSR, und eine Kampagne ruft ganz Berlin zum Mitmachen auf. Die besten Plakate hängen danach in der Stadt oder laufen auf Social Media."],
      m: "lr", items: [["bsr-website.jpg", 1519 / 1800], ["bsr-feed", 0.5625, "", "", "Social Media"], ["bsr-praesentation.jpg", 1.5, "", "", "Wir am Pitchen"]] },
    { h: "Probier’s aus!", m: "tool" },
    { h: "Ausblick", p: ["Für uns ist das Projekt noch lange nicht zu Ende. Wir glauben daran, dass Mülltrennen mehr Spaß macht, wenn die Stadt selbst mitredet. Deshalb wollen wir den Konfigurator noch einfacher machen und das Projekt der BSR vorstellen."],
      m: "one", items: [["bsr-wand", 16 / 9]] },
  ],
};
const CS_MG = {
  intro: ["Für das Projekt im ersten Semester sollten wir uns einen Text aussuchen und daraus, ohne ihn zu verändern, ein Magazin oder Buch gestalten. Wir fanden einen Text zum Thema Krankheiten.", "Daraus wurde ein Band einer Magazinreihe, die speziell für Wartezimmer in Arztpraxen gedacht ist. Sie soll Menschen in einfacher Sprache und mit viel visuellem Reiz informieren. Jeder Band hat eine eigene Farbe, aber immer die gleiche gelbe Überschrift. Für diesen Band haben wir Infektionskrankheiten gewählt."],
  ctx: "<span class='cs-mw'>Endsemesterprojekt, zusammen</span> mit Marlene\u00a0Müller, betreut von Prof.\u00a0Jürgen\u00a0Huber",
  sw: "InDesign, Photoshop",
  hero: ["mag-cover.jpg", 1258 / 1778, "", "ln", "Cover"],
  s: [
    { h: "Herangehensweise", p: ["Unser Text stammt vom Robert Koch Institut und erklärt Infektionskrankheiten von A bis Z. Am Inhalt durften wir nichts ändern, also lag alles in der Gestaltung. Mit Bildern, Farben und Schrift haben wir die Seiten so aufgebaut, dass man gern weiterliest."],
      m: "one", items: [["magazin", 16 / 9]] },
    { h: "Thema", p: ["Das Projekt ist fiktiv. Wir haben es für Wartezimmer entwickelt, einen ausgedachten Verband, der Magazine für Arztpraxen herausgibt. Man kann sie dort lesen und auch mitnehmen.", "Denn wo liest man heute noch gedruckte Magazine? Im Wartezimmer. Medizinische Broschüren und Informationsmaterialien sind aber oft kompliziert oder langweilig geschrieben. Deshalb erklärt jeder Band eine Krankheit so einfach und lebendig, dass man gern weiterblättert, gerade auch als Kind oder Jugendliche*r."],
      m: "one", items: [["mag-cover-bund.jpg", 2576 / 1778, "", "ln", "Rückseite und Vorderseite"]] },
    { h: "Stilmittel", p: ["Pink und Schwarz sind ein starkes Paar. Pink wirkt freundlich und ein bisschen frech. Es nimmt einem ernsten Thema die Schwere und fällt zwischen grauen Broschüren sofort auf. Schwarz gibt Halt und sorgt für den stärksten Kontrast.", "Genau davon lebt die Typografie. Die schmale, fette Korolev Compressed steht schwarz auf Pink oder pink auf Schwarz und springt sofort ins Auge. Der Fließtext in Source Sans bleibt dagegen ruhig und klar, damit man auch längere Abschnitte mühelos liest."],
      rows: [{ full: 1, wide: 1, items: [["mag-schrift.jpg", 1.4, "", "", "Headline"], ["mag-text.jpg", 2059 / 1540, "", "", "Text Source Sans Variable"], ["mag-farbe.jpg", 1, "", "", "Farbe"]] }] },
    { m: "ov",
      items: [1, 2, 14, 10, 13, 4, 12, 16, 19, 6, 20, 7].map(n => `mag-ds-${String(n).padStart(2, "0")}.jpg`) },
    { rows: [{ full: 1, wide: 1, items: [["mag-mockup-2.jpg", 1125 / 1398, "", "", "Magazinstapel"], ["mag-mockup-1.jpg", 2576 / 1852, "", "", "Doppelseite Frühere Infektionskrankheiten"]] }] },
  ],
};
const CS_BB = {
  ctx: "<span class='cs-mw'>Semesterprojekt im 4.\u00a0Semester,</span> zusammen mit Josefin\u00a0Steiner und Schein\u00a0Kollektiv",
  sw: "Illustrator, InDesign, Photoshop",
  hero: ["bb-plakat.jpg", 0.7072, "", "", "Plakat Babylon Berlin"],
  s: [
    { h: "Schein Kollektiv", ww: 8, p: ["Schein Kollektiv ist ein Berliner Designstudio, das grafische Requisiten für Filme und Serien gestaltet, zum Beispiel für Die Tribute von Panem und Babylon Berlin. Bei Babylon Berlin sind sie seit der ersten Staffel dabei, und für die fünfte Staffel durften wir mit ihnen zusammenarbeiten."],
      m: "lr", items: [["yt:ZrMnQizCoOY", 16 / 9, "", "", "Trailer"], ["bb-schein-logo.jpg", 1, "", "logo", "Logo Schein Kollektiv"]] },
    { h: "Persona", p: ["Jede Gruppe hat eine Szene aus der Serie bekommen, unsere war die Bezirkszentrale der KPD. Nach langer Recherche sind wir auf Liselotte Herrmann gestoßen. Sie studierte in Berlin, trat 1931 der KPD bei und protestierte offen gegen Hitlers Machtübernahme. Später ging sie in den Widerstand und wurde 1938 als erste Frau im NS\u2011Staat aus politischen Gründen hingerichtet. Ihr Leben ist die Vorlage für unsere Persona Lilo Storch, die in der Bezirkszentrale arbeitet. Den Namen und ein paar Daten haben wir verändert, um freier gestalten zu können. Alle Props spielen am selben Tag, dem 10.\u00a0Januar 1933."],
      m: "pair", items: [["bb-steckbrief.jpg", 521 / 900, "", "", "Steckbrief"], ["bb-ausweis.webp", 1.45, "", "id", "Ausweis Lilo Storch"]] },
    { h: "Recherche", p: ["Der 10.\u00a0Januar 1933 liegt nur drei Wochen vor der Machtübernahme. Die Stimmung ist angespannt, und niemand weiß, was als Nächstes kommt. Wir haben zur Geschichte, zu Lilo und zu echten Dokumenten dieser Zeit recherchiert. Für die KPD haben wir uns das Karl\u2011Liebknecht\u2011Haus angeschaut und überlegt, was in Lilos Szene wirklich auf dem Tisch liegen würde."],
      m: "lr", vl: 1, items: [["bb-recherche.jpg", 1869 / 2812, "", "", "Rechercheboard"], ["bb-board.jpg", 2400 / 903, "", "", "Board"]] },
    { h: "Set Design", p: ["Um unsere Props zeigen zu können, mussten wir uns zuerst überlegen, wo sie liegen. Nach dem Vorbild des Karl\u2011Liebknecht\u2011Hauses haben wir Lilos Schreibtisch in der Bezirkszentrale entworfen, mit allem, was dort hingehört. Meine Partnerin Josefin hat ihn dann gezeichnet."],
      m: "lr", items: [["bb-set-hall.jpg", 1.4087, "", "", "Set"], ["bb-set-desk.jpg", 1, "", "", "Set"]] },
    { h: "Prozess", p: ["In InDesign und Illustrator haben wir jedes Dokument nachgebaut, vom Brief bis zum Ausweis. Auch Stempel und Beitragsmarken mussten wir selbst gestalten. Die Schrift stammt von der Schreibmaschine, aber da muss man aufpassen. Die meisten Schreibmaschinenschriften am Computer kommen von viel jüngeren Maschinen. Uns ist das einmal passiert, und die Profis haben es sofort gesehen."],
      m: "one", items: [["bb-schriftproben.jpg", 2000 / 1186, "", "", "Schriftproben"]],
      rows: [{ full: 1, wide: 1, items: [["bb-layouts.jpg", 2400 / 1227, "", "", "Layouts aus InDesign und Illustrator"]] }, { full: 1, items: [["bb-marken.webp", 1.508, "", "", "Mitgliedsmarken"], ["bb-stempel-berlin.webp", 1, "", "", "Stempel"], ["bb-stempel-workshop.jpg", 1, "", "", "Stempelentwürfe"]] }] },
    { h: "Digital Aging", p: ["Am Computer sieht ein frischer Stempel viel zu perfekt aus. Deshalb haben wir gelernt, Dokumente schon digital altern zu lassen. Mal fehlt beim Stempel etwas Tinte, mal läuft die Schrift leicht aus, als hätte das Farbband geschmiert. Auch die Texte haben wir oft ein bisschen schief gesetzt, und manchmal sogar einzelne Buchstaben, weil die Schreibmaschinen damals nicht so präzise waren."],
      m: "pair", stamp: "bb-stempel-stuttgart.png", items: [["bb-plakat-vorher.jpg", 827 / 1170, "", "", "Plakat vorher"], ["bb-plakat-nachher.jpg", 839 / 1182, "", "", "Plakat nachher"]] },
    { h: "Analoges Aging", p: ["Danach ging es von Hand weiter. Wir haben die Ränder mit Wachs eingerieben, damit sie benutzt aussehen, Ecken abgerundet, Blätter geknickt, zerknüllt und an den Kanten leicht eingerissen. Dazu kam viel Stempeln und Nachstempeln, und manches haben wir mit Buntstift nachgeschrieben."],
      more: [{ h: "Papierauswahl", p: ["Weißes Papier war tabu, weil es vor der Kamera viel zu hell leuchtet, und so helles Papier gab es damals auch kaum. Trotzdem durfte nichts aussehen, als wäre es fast hundert Jahre alt. In der Szene ist es ja 1933, also müssen die Props wirken wie frisch gedruckt. Für die Zeitung haben wir lange nach Papier gesucht, das dünn genug ist, für die Ausweise brauchten wir dickes Papier mit Struktur. Dabei haben wir uns immer an Originalen orientiert."] }],
      m: "one", items: [["bb-making-of.jpg", 1.3333, "", "", "Analoges Aging"]] },
    { h: "Handschrift", p: ["Ich habe stundenlang geübt, wie Menschen damals geschrieben haben, und unzählige Schriften ausprobiert, bis ich sie mit Tinte nachschreiben konnte. Inzwischen hat das sogar ein bisschen auf meine eigene Handschrift abgefärbt. Damit habe ich Briefe, Umschläge und die Mappen für die Unterschriftenlisten beschriftet. Weil nicht jedes Dokument von derselben Person stammt, brauchte ich dafür verschiedene Handschriften."],
      m: "expo", items: [["bb-handschrift-vorlage.jpg", 980 / 852, "", "", "Handschrift Vorlage"], ["bb-brief.jpg", 1095 / 1400, "", "", "Brief"], ["bb_01.jpg", 1.5003, "", "", "Brief"]] },
    { h: "Finale Props", tw: 1, p: ["Auf Lilos Schreibtisch liegt alles, was sie am 10.\u00a0Januar 1933 braucht. Ganz links liegt die Akte mit den Mitschriften aus der Bezirkszentrale, daneben der Reisepass ihres Freundes. Rechts liegt die Rote Fahne, die direkt im Karl\u2011Liebknecht\u2011Haus gedruckt wurde, dazu zwei farbige Flugblätter, eine weitere Zeitung, ein geöffneter Brief ihres Freundes, ein ausgefülltes Anmeldeformular und ein Wahlzettel für die Reichstagswahl.", "Ganz rechts liegt die zweite Akte, die der Roten Hilfe. Darunter folgen ein Antrag auf Mitgliedschaft in der KPD, ein ausgefüllter Funktionärsausweis, ein Brief ihres Vaters und ihre Mitgliedskarte. Weiter unten liegen die Unterschriftenliste der Studierenden ihrer Universität, eine Karte mit den geheimen Treffpunkten der Roten Hilfe, ein Flugblatt, eine Verbotsverfügung der Polizei und ein Brief von Lilo an ihren Vater.", "Ganz unten liegen die Rückseite des Reisepasses, eine Sammelliste und die Innenseite ihrer Mitgliedskarte mit den Beitragsmarken. Dazu kommt ihr Notizbuch mit allem, was wichtig ist, vom Einkaufen und Babysitten bis zu den geheimen Treffen mit ihrer Gruppe und den Terminen in der Zentrale der KPD."],
      rows: [{ full: 1, wide: 1, items: [["bb_02.jpg", 1.5631, "", "", "Finale Props"]] }, { full: 1, wide: 1, ng: 1, items: [["bb_03.jpg", 1.5631, "", "", "Finale Props"]] }, { full: 1, wide: 1, ng: 1, items: [["bb_04.jpg", 1.5631, "", "", "Finale Props"]] }, { full: 1, items: [["bb-wahlplakat-1.jpg", 0.707, "", "", "KPD Plakat"], ["bb-wahlplakat-2.jpg", 0.707, "", "", "KPD Plakat"], ["bb-wahlplakat-3.jpg", 0.707, "", "", "KPD Plakat"], ["bb-plakat-foto.jpg", 1082 / 1400, "", "", "Plakat Foto"]] }] },
    { p: ["Die drei Wahlplakate der KPD lagen nicht auf dem Tisch, sie hingen an der Wand und rufen zur Wahl auf. Dazu kommt Lilos persönlicher Kalender mit all ihren wichtigsten Terminen. Er ist nur bis Januar gefüllt, denn alles spielt am 10.\u00a0Januar 1933."], m: "one", items: [["bb-kalender.webp", 1.466, "", "", "Kalender"]] },
    { h: "Ausstellung", p: ["Ich war bei der Berliner Premiere der fünften Staffel von Babylon Berlin dabei. Im Sommer waren unsere Props außerdem Teil der Hauptausstellung an der HTW und haben dort viele Menschen begeistert."],
      m: "expo", items: [["bb-expo-2.jpg", 0.6665, "", "", "Ausstellung"], ["bb-expo-1.jpg", 0.6665, "", "", "Ausstellung"], ["bb-premiere.jpg", 1.3333, "", "", "Premiere"]] },
  ],
};
/* No. 72: Markenidentität für private Gespann-Ausfahrten in Berlin */
const CS_NO = {
  intro: ["Ein Mechaniker aus Berlin kam mit einer besonderen Sammlung zu mir. Historische Motorräder mit Beiwagen vom Typ M72, die er gemeinsam mit seinem Vater gesammelt und selbst restauriert hat. Er möchte Gäste im Beiwagen mitnehmen und ihnen Berlin zeigen, privat und für höchstens zwei Personen.", "Meine Aufgabe war, diesem Vorhaben eine Identität zu geben. Einen Namen, eine Haltung und ein Erscheinungsbild, das der Seltenheit der Maschinen gerecht wird."],
  ctx: "Privatauftrag",
  lst: "Recherche, Positionierung,<br>Logo, Farben, Typografie,<br>Print, Merch",
  hero: ["no72-sammlung-fenster.jpg", 1717 / 2576, "", "", "No. 72"],
  s: [
    { h: "Recherche und Wettbewerb", p: ["Zuerst habe ich mir angesehen, was es in Berlin schon gibt. Die Trabi-Safari ist bunt, laut und gesellig, ein Spaß in der Kolonne. Seit 2026 gibt es außerdem einen Anbieter, der ebenfalls Touren im Motorradgespann anbietet. Dazu kommt eine private Tour durch Ost-Berlin im sowjetischen Oldtimerbus.", "Daraus wurde klar, dass das Fahrzeug allein die Marke nicht besonders macht. Frei war eine andere Position, ganz privat und ganz hochwertig. Genau dort sollte No. 72 stehen.", "Eine zweite Herausforderung war die Geschichte der Maschine selbst. Die M72 wurde ab 1941 in der Sowjetunion nach dem Vorbild einer BMW gebaut. Ich wollte die Liebe zur Technik zeigen, ohne militärische Symbolik und ohne Kriegsromantik."],
      en: { h: "Research and competition", p: ["I began by looking at what Berlin already offers. The Trabi Safari is colourful, loud and sociable, a fun ride in convoy. Since 2026 another provider has also been running sidecar tours. On top of that there is a private tour of East Berlin in a vintage Soviet bus.", "It became clear that the vehicle alone does not make a brand special. One position was still open, entirely private and entirely premium. That is where No. 72 belonged.", "A second challenge was the history of the machine itself. The M72 was built in the Soviet Union from 1941, modelled on a BMW. I wanted to show a love of engineering without military symbolism and without romanticising war."] },
      m: "stk", items: [["no72-skizzenbuch-1.jpg", 2000 / 1407, "", "", "Skizzenbuch"], ["no72-skizzenbuch-2.jpg", 1240 / 1780, "", "", "Skizzenbuch"]] },
    { h: "Von Menschenhand", p: ["Auf der Suche nach einem Gegenpol zum Militärischen bin ich bei der Renaissance gelandet. Damals waren Kunst und Technik noch dasselbe. Leonardo da Vinci hat Gemälde gemalt und Maschinen entworfen, mit demselben Blick. Verstehen, wie etwas funktioniert, und es mit der Hand umsetzen.", "Genau das verbindet ein Ölgemälde mit einem Boxermotor. Beide sind menschengemacht, durchdacht und gebaut, um zu bleiben. Auch die Werkstatt von Vater und Sohn erinnert an die Werkstätten der alten Meister.", "Daraus wurde der Leitgedanke der Marke. Die M72 wird behandelt wie ein Meisterwerk, so wie ein Museum ein Gemälde behandelt. Die Renaissance ist dabei kein Thema der Tour, sondern der Blick, mit dem die Marke alles zeigt. Auch die Bildsprache folgt diesem Blick. Dunkle Hintergründe, warmes Seitenlicht und ruhige Kompositionen setzen die Maschinen in Szene wie Gemälde."],
      en: { h: "Made by hand", p: ["Looking for a counterweight to anything military, I arrived at the Renaissance. Back then art and engineering were still one and the same. Leonardo da Vinci painted pictures and designed machines with the same eye. Understand how something works, then make it by hand.", "That is exactly what connects an oil painting with a boxer engine. Both are made by people, carefully considered and built to last. Even the father and son workshop recalls the studios of the old masters.", "This became the guiding idea of the brand. The M72 is treated as a masterpiece, the way a museum treats a painting. The Renaissance is not the subject of the tour, but the lens through which the brand shows everything. The imagery follows the same view. Dark backgrounds, warm side light and calm compositions stage the machines like paintings."] },
      m: "col", items: [["no72-leonardo-1.jpg", 960 / 1362, "", "", "Leonardo da Vinci"], ["no72-leonardo-3.jpg", 584 / 525, "", "", "Leonardo da Vinci"], ["no72-leonardo-2.jpg", 994 / 558, "", "", "Leonardo da Vinci"], ["no72-gemaelde.jpg", 2000 / 1521, "", "", "Gemälde"]] },
    { h: "Der Name", p: ["No. 72 ist bewusst knapp. Die Zahl verweist auf den Modellnamen M72, ohne ihn auszusprechen. Das No. erinnert an nummerierte Kunstwerke, Editionen oder Typenschilder. Jedes Stück ist einzeln gezählt und hat seine eigene Geschichte.", "Gleichzeitig vermeidet der Name alles, was militärisch klingt. Er ist international lesbar und funktioniert für Gäste aus aller Welt."],
      en: { h: "The name", p: ["No. 72 is deliberately brief. The number refers to the model name M72 without spelling it out. The No. recalls numbered artworks, editions or type plates. Every piece is counted individually and has its own story.", "At the same time the name avoids anything that sounds military. It reads well internationally and works for guests from all over the world."] },
      m: "one", cls: "no-half", items: [["no72-motorrad.jpg", 1011 / 660, "", "", "Motorrad mit Beiwagen"]] },
    { h: "Die Sammlung", p: ["Ich habe ihn zu der Sammlung begleitet, die er gemeinsam mit seinem Vater aufgebaut hat, um dort Fotos einzufangen.", "Zwischen Gardinen, Pflanzen und Sonnenlicht stehen die Maschinen, als hätten sie nur kurz Pause gemacht. Genau diese Stimmung sollte die Marke mitnehmen."],
      en: { h: "The collection", p: ["I accompanied him to the collection he built together with his father, to capture it in photographs.", "Among curtains, plants and sunlight the machines stand as if they were only taking a short break. This is exactly the mood the brand should carry."] },
      m: "pair", items: [["no72-sammlung-museum.jpg", 1717 / 2576, "", "", "Sammlung"], ["no72-sammlung-fenster.jpg", 1717 / 2576, "", "", "Sammlung"], ["no72-sammlung-reihen.jpg", 1717 / 2576, "", "", "Sammlung"]] },
    { h: "Das Logo", p: ["Das Logo ist von Hand entstanden. Ich habe No 72 als Skizze kalligrafisch in ein Oval geschrieben und anschließend in Vektorpfade übertragen. Der handschriftliche Charakter sollte dabei erhalten bleiben. Die Linien dürfen leben, nur das Oval ist geometrisch sauber gezogen.", "Für die Handschrift gab es zwei Gründe. Sie erzählt dieselbe Geschichte wie die Marke, denn alles an No. 72 ist menschengemacht. Und sie erinnert an Signaturen auf Gemälden und an die Notizen in Leonardos Skizzenbüchern.", "Das Oval greift die Form alter Typenschilder und Plaketten auf. So funktioniert das Logo auch geprägt auf Leder oder Messing."],
      en: { h: "The logo", p: ["The logo was made by hand. I wrote No 72 in calligraphy inside an oval as a sketch and then traced it into vector paths. The handwritten character was meant to survive the process. The lines are allowed to live, only the oval is drawn with geometric precision.", "There were two reasons for the handwriting. It tells the same story as the brand, because everything about No. 72 is made by hand. And it recalls signatures on paintings and the notes in Leonardo's sketchbooks.", "The oval echoes the shape of old type plates and badges. That way the logo also works embossed in leather or brass."] },
      rows: [
        { full: 1, wide: 1, items: [["no72-skizze-2.jpg", 1400 / 665, "", "", "Skizze"], ["no72-skizze-3.jpg", 1400 / 634, "", "", "Skizze"], ["no72-skizze-4.jpg", 1400 / 912, "", "", "Skizze"]] },
        { full: 1, items: [["no72-skizze-1.jpg", 0.75, "", "", "Bleistiftskizze"], ["no72-logo-schwarz.jpg", 2091 / 2576, "", "", "Logo"]] },
      ] },
    { h: "Die Farben", p: ["Die Palette besteht aus vier Farben. Sie verbindet die Maschine mit der Malerei und hält trotzdem Abstand zu allem Militärischen.", "Am Anfang stand ein Olivgrün, das jedoch zu sehr an Militär erinnerte. Ich habe es zu einem tiefen Smaragdgrün verschoben, das an Grüne Erde und Grünspan aus der Malerei erinnert, aber auch an lackierte Oldtimer. Es ist die Hauptfarbe der Marke.", "Silber steht für Chrom und blankes Metall, Glamour Gold für Messing, Instrumente und Blattgold. Beide gibt es als Metallicfarbe, damit sie im Druck wirklich glänzen.", "Cambridge Brown erinnert an Sattel, Lederhelm und Umbra, ein klassisches Erdpigment, und bringt Wärme in die Palette.", "Alle Farben habe ich mit Pantone und CMYK festgelegt, damit sie im Druck, auf Textilien und auf Leder gleich wirken."],
      en: { h: "The colours", p: ["The palette consists of four colours. It connects the machine with painting while keeping its distance from anything military.", "It began with an olive green, but that felt too military. I shifted it towards a deep emerald, reminiscent of green earth and verdigris in painting as well as lacquered classic vehicles. It is the brand's primary colour.", "Silver stands for chrome and bare metal, Glamour Gold for brass, instruments and gold leaf. Both exist as metallic inks, so they truly shine in print.", "Cambridge Brown recalls saddles, leather helmets and umber, a classic earth pigment, and brings warmth to the palette.", "I defined every colour in Pantone and CMYK so that it looks the same in print, on textiles and on leather."] },
      m: "one", items: [["no72-farben.jpg", 2000 / 1126, "", "", "Farbpalette"]] },
    { h: "Die Typografie", p: ["Ich habe zwei Schriften kombiniert, eine für jede Seite der Idee.", "Für Überschriften verwende ich die IvyOra. Sie ist elegant und feierlich und steht für Kunst, Geschichte und Wertigkeit.", "Für Fließtext verwende ich die Poppins. Ihre klaren, geometrischen Formen habe ich von den Kennzeichen der Motorräder abgeleitet. Sie steht für Technik und Präzision und hält die Marke gut lesbar.", "Bewusst ausgeschlossen habe ich Fraktur und Schablonenschriften, weil beide sofort militärisch oder historisch belastet wirken."],
      en: { h: "Typography", p: ["I combined two typefaces, one for each side of the idea.", "For headlines I use IvyOra. It is elegant and festive and stands for art, history and value.", "For body text I use Poppins. I derived its clear, geometric shapes from the number plates of the motorcycles. It stands for engineering and precision and keeps the brand easy to read.", "I deliberately ruled out blackletter and stencil type, because both immediately feel military or historically loaded."] },
      m: "pair", items: [["no72-ivyora.jpg", 2531 / 1806, "", "", "IvyOra"], ["no72-poppins.jpg", 2514 / 1795, "", "", "Poppins"]] },
    { h: "Die Touchpoints", p: ["Bei einer Dienstleistung ist das Erlebnis das Produkt. Deshalb habe ich die Momente gestaltet, die ein Gast in der Hand hält.", "Viele Ausfahrten werden verschenkt. Deshalb gibt es eine Gift Card als Einladung zur Ausfahrt. Vorne liegt eine Landschaft im Stil der alten Meister, hinten Leonardos Zahnräder auf Smaragdgrün."],
      en: { h: "Touchpoints", p: ["With a service, the experience is the product. So I designed the moments a guest actually holds in their hands.", "Many rides are given as gifts. That is why there is a gift card, an invitation to a ride. The front shows a landscape in the style of the old masters, the back Leonardo's gears on emerald green."] },
      rows: [{ full: 1, wide: 1, items: [["no72-giftcard-vorne.jpg", 1780 / 1257, "", "", "Gift Card Vorderseite"], ["no72-giftcard-hinten.jpg", 1780 / 1233, "", "", "Gift Card Rückseite"]] }] },
    { h: "Die Visitenkarte", p: ["Für die Visitenkarte habe ich den Boxermotor der M72 auf seine Umrisse reduziert und daraus eine Form gemacht. Sie ist ohne Farbe ins Papier gepresst, nur Schrift und Logo glänzen in Silber."],
      en: { h: "The business card", p: ["For the business card I reduced the boxer engine of the M72 to its outlines and turned it into a shape. It is pressed into the paper without ink, only the type and the logo shine in silver."] },
      rows: [
        { full: 1, wide: 1, items: [["no72-motor.jpg", 1.5, "", "", "Boxermotor"], ["no72-visitenkarte.jpg", 1006 / 654, "", "", "Visitenkarte Rohdatei"]] },
        { full: 1, wide: 1, items: [["no72-visitenkarte-mockup.jpg", 1647 / 955, "", "", "Mockup"]] },
      ] },
    { h: "Poster", p: ["Die Poster sind eine Reihe von Fotografien aus der Sammlung. Jedes Motiv bekommt einen eigenen Spruch, hier zum Beispiel „Manche Wege fährt man nur einmal.“"],
      en: { h: "Poster", p: ["The posters are a series of photographs from the collection. Each motif gets its own line, here for example “Some roads you only ride once.”"] },
      m: "one", items: [["no72-poster.jpg", 1083 / 1453, "", "", "Poster"]] },
    { h: "Merch", p: ["Das Merch sollte sich wie ein Andenken anfühlen, nicht wie ein Souvenir. Mein Maßstab war, ob man es auch tragen oder benutzen würde, wenn kein Logo darauf wäre.", "Dazu gehören ein T-Shirt mit dem Gespann, ein Schlüsselanhänger aus Leder mit geprägtem Logo und ein Kunstdruck, auf dem die M72 aus dem Dunkel vor dem großen Logo auftaucht."],
      en: { h: "Merchandise", p: ["The merchandise should feel like a keepsake, not a souvenir. My benchmark was whether you would still wear or use it if there were no logo on it.", "It includes a T-shirt showing the motorcycle and sidecar, a leather key fob with an embossed logo and an art print where the M72 emerges from the dark in front of the large logo."] },
      rows: [{ full: 1, wide: 1, items: [["no72-shirt.jpg", 1119 / 1405, "", "", "T-Shirt"], ["no72-anhaenger.jpg", 1123 / 1401, "", "", "Schlüsselanhänger"], ["no72-kunstdruck.jpg", 694 / 872, "", "", "Kunstdruck"]] }] },
  ],
  en: { ctx: "Private commission", lst: "Research, positioning,<br>logo, colour, typography,<br>print, merchandise", intro: ["A mechanic from Berlin came to me with a remarkable collection. Historic M72 motorcycles with sidecars, which he collected with his father and restored himself. He wants to take guests along in the sidecar and show them Berlin, privately and for no more than two people.", "My task was to give this venture an identity. A name, an attitude and a visual appearance worthy of how rare these machines are."] },
};
/* Inyeon: Übung, eine Woche aus dem Jahr in drei Stunden gelayoutet */
const IY_TITLES = ["Gift on Paper", "Pull Up a Chair", "Service, Service", "The Third Train", "꼬마", "Once in a Blood Moon", "No Words Needed"];
/* Farben mit Namen und Werten */
const IY_COLORS = [
  [["Red thread", "Roter Faden"], "#A22628", "162 38 40", "24 100 97 21"],
  [["Sea blue", "Meeresblau"], "#C4DCE0", "196 220 224", "27 6 13 0"],
];
/* Bestandteile einer Doppelseite: [Beschriftung DE, EN, Punkt x, Punkt y (Anteil vom Bild), Seite l/r/o] */
const IY_PARTS = [
  ["Seitenzahl", "Page number", 0.016, 0.026, "l"],
  ["Foto", "Photo", 0.28, 0.26, "l"],
  ["Englischer Text", "English text", 0.154, 0.83, "l"],
  ["Datum", "Date", 0.251, 0.05, "o"],
  ["Titel", "Title", 0.59, 0.072, "o"],
  ["Widmung", "Dedication", 0.582, 0.272, "r"],
  ["Koreanischer Text", "Korean text", 0.854, 0.413, "r"],
  ["Foto", "Photo", 0.86, 0.86, "r"],
];
const CS_IY = {
  intro: ["Inyeon ist in einer Übung entstanden. Wir durften uns eine Woche aus dem Jahr aussuchen und hatten drei Stunden Zeit, um sie zu layouten.", "Ich habe meine erste Reise nach Korea gewählt, eine Woche in Seoul und Busan. Jede Doppelseite ist einem anderen Menschen gewidmet, als Dankeschön. Darum steht jeder Text auch eins zu eins auf Koreanisch daneben, damit ich ihn verschicken kann."],
  ctx: "Dreistündige Übung,<br>um eine Handvoll Layouts zu entwickeln",
  sw: "InDesign, Photoshop,<br>Lightroom",
  hero: ["inyeon-p01.jpg", 0.705, "", "eager", "Cover"],
  s: [
    { h: "Recherche", p: ["Zuerst habe ich alles aus dieser Woche gesammelt, Fotos, Texte und Nachrichten. Daraus habe ich die Momente ausgesucht, die mir am meisten bedeutet haben, und die Menschen, die dazugehören."],
      en: { h: "Research", p: ["First I gathered everything from that week, photos, notes and messages. From all of it I chose the moments that meant the most to me, and the people who belong to them."] },
      m: "one", cls: "iy-same", items: [["iy-sammlung.jpg", 1426 / 2000, "", "", "Sammlung"]] },
    { h: "Texte und Titel", p: ["Zu jedem Menschen habe ich einen kurzen Text geschrieben. Jeder Titel gehört zu genau einem Text und trägt schon eine Bedeutung. Pull Up a Chair steht zum Beispiel für den Abend, an dem wir zwei Studenten zum Kartenspielen an unseren Tisch geholt haben."],
      en: { h: "Texts and titles", p: ["For each person I wrote a short text. Every title belongs to exactly one text and already carries its meaning. Pull Up a Chair, for instance, stands for the evening we invited two students to our table for a game of cards."] },
      m: "titles" },
    { h: "Typo und Farben", p: ["Das Rot steht für den roten Faden. In Ostasien erzählt man sich, dass ein unsichtbarer roter Faden Menschen verbindet, die sich begegnen sollen. Er zieht sich als Linie durch das ganze Buch.", "Das Blau ist das Meer in Busan und das vertraute, schöne Gefühl, das ich dort überall wiedergefunden habe. Gesetzt ist alles in der Adobe Jenson Pro, einer ruhigen Schrift mit warmem Charakter."],
      en: { h: "Type and colour", p: ["The red stands for the red thread. In East Asia, people say an invisible red thread connects those who are destined to meet. It runs through the whole book as a single line.", "The blue is the sea in Busan and the familiar, gentle feeling I found there wherever I went. Everything is set in Adobe Jenson Pro, a calm typeface with a warm character."] },
      rows: [{ full: 1, wide: 1, items: [["iy-schrift.jpg", 770 / 550, "", "ln", "Adobe Jenson Pro"], ["iy-text.jpg", 635 / 955, "", "ln", "Text Adobe Jenson Pro"], ["sw:iy", 1, "", "", "Farbe"]] }] },
    { h: "Aufbau", p: ["Jede Doppelseite folgt demselben Aufbau. Oben stehen das Datum und der Titel, darunter, wem die Seite gewidmet ist. Der englische und der koreanische Text stehen gleichwertig nebeneinander, dazwischen meine Fotos."],
      en: { h: "Structure", p: ["Every spread follows the same structure. The date and the title sit at the top, with the person it is dedicated to just below. The English and the Korean text stand side by side as equals, with my photos in between."] },
      m: "map" },
    { h: "Fotos", p: ["Alle Fotos im Buch sind von mir. Die Menschen, denen ich die Seiten widme, zeige ich bewusst nicht, ich beschreibe sie. Hier eine kleine Auswahl, wie ich Busan fotografiert habe."],
      en: { h: "Photographs", p: ["All photos in the book are my own. I deliberately chose to describe the people the spreads are dedicated to rather than show them. Here is a small selection of how I photographed Busan."] },
      rows: [{ full: 1, wide: 1, items: [["iy-busan-4.jpg", 3 / 4, "", "", "Busan"], ["iy-busan-1.jpg", 2 / 3, "", "", "Busan"], ["iy-busan-3.jpg", 2 / 3, "", "", "Busan"], ["iy-busan-2.jpg", 4 / 3, "", "", "Busan"]] }] },
    { h: "Layout", en: { h: "Layout" }, m: "iyov" },
    { h: "Selbst durchblättern", en: { h: "Leaf through it" }, m: "flip" },
  ],
  en: { ctx: "Three-hour exercise<br>to develop a handful of layouts", intro: ["Inyeon began as an exercise. We were each free to pick one week of the year and had three hours to lay it out.", "I chose my first trip to Korea, a week in Seoul and Busan. Every spread is dedicated to a different person as a thank you. That is why each text also appears word for word in Korean, so I can send it to them."] },
};
/* Englische Fassung der Fallstudien, Schlüssel ist die deutsche Überschrift (oder der Anfang des ersten Absatzes) */
const CS_EN = {
  // Müll ABC
  Aufgabe: { h: "The brief", p: ["During a short project week, we had five days to programme a generative typographic tool. We approached it the other way round. First we built the tool, and only then did we develop a use case and a marketing strategy for it."],
    days: ["Exploring code", "First prototype", "Refining the code", "Building the campaign", "Presentation"],
    p2: ["It all began with a crocheted apple that I rebuilt in code. From there grew an alphabet of fruit, A for apple, B for banana."] },
  "Neuer Look": { h: "A new look", p: ["We then traded the crochet look for linocut. It feels bold and raw, and its colours blend when printed on top of one another. The tool does exactly that. Each new letter is layered over the last until red, green and yellow slowly turn brown. We developed the graphics together with Claude, and every one of them lands somewhere new each time."] },
  "Wofür?": { h: "What for?", p: ["Next, we asked ourselves where the tool might belong, from supermarkets to dietary supplements. In the end we arrived at the BSR, Berlin’s waste management company, whose campaigns are known across the city for their wit."] },
  "5 Kategorien": { h: "Five categories", p: ["The fruit became five categories, one for each bin. Glass, paper, organic waste, recyclables and residual waste. The more you type, the more everything merges into a brown mass that can no longer be separated, just like waste thrown into the wrong bin."] },
  "Das Plakat": { h: "The poster", p: ["The tool is aimed above all at young people. They are invited to combine youth slang with waste vocabulary and write their own slogans for the streets of Berlin. That is why the poster is kept as simple as possible, a single headline set entirely in capitals, legible at a passing glance."] },
  Konfigurator: { h: "Configurator", p: ["At first there were far too many settings, even a second texture made of crochet graphics. So we decluttered, fittingly for the subject. Now you simply choose a word, a bin and a format. The result can be saved as an image or as a video for social media. The posters themselves are printed on recycled paper, which is where the beige background comes from."] },
  Pitch: { h: "Pitch", p: ["The tool lives on the BSR website, and a campaign invites all of Berlin to take part. The best posters then appear across the city or run on social media."] },
  "Probier’s aus!": { h: "Try it yourself!" },
  Ausblick: { h: "Outlook", p: ["For us, the project is far from finished. We believe that separating waste becomes more engaging when the city itself has a voice. That is why we want to simplify the configurator even further and present the project to the BSR."] },
  // Infektionskrankheiten
  Herangehensweise: { h: "Approach", p: ["Our source text comes from the Robert Koch Institute and covers infectious diseases from A to Z. We were not allowed to change a single word, so everything depended on the design. Through images, colour and typography, we shaped the pages so that readers want to keep going."] },
  Thema: { h: "Concept", p: ["The project is fictional. We developed it for Wartezimmer, an imaginary association that publishes magazines for doctors’ surgeries, to be read in the waiting room and taken home.", "After all, where do people still read printed magazines? In the waiting room. Yet medical brochures and information leaflets are often complicated or simply dull. Each issue therefore explains one illness so clearly and vividly that you want to keep turning the pages, children and teenagers included."] },
  Stilmittel: { h: "Visual language", p: ["Pink and black make a strong pair. Pink feels friendly and a little cheeky. It lightens a serious subject and stands out instantly among grey brochures. Black provides structure and the strongest possible contrast.", "The typography thrives on exactly that. The narrow, heavy Korolev Compressed appears black on pink or pink on black and catches the eye at once. The body text in Source Sans, by contrast, stays calm and clear, so that even longer passages read effortlessly."] },
  // Props Babylon Berlin
  "Schein Kollektiv": { h: "Schein Kollektiv", p: ["Schein Kollektiv is a Berlin design studio that creates graphic props for film and television, including The Hunger Games and Babylon Berlin. They have been part of Babylon Berlin since its first season, and for the fifth season we had the opportunity to work with them."] },
  Persona: { h: "Persona", p: ["Each group was assigned a scene from the series, and ours was the KPD district headquarters. After extensive research, we came across Liselotte Herrmann. She studied in Berlin, joined the KPD in 1931 and openly protested against Hitler’s rise to power. She later joined the resistance and, in 1938, became the first woman in Nazi Germany to be executed for political reasons. Her life became the basis for our persona, Lilo Storch, who works at the district headquarters. We changed her name and a few dates to give ourselves more creative freedom. All props are set on the same day, 10 January 1933."] },
  Recherche: { h: "Research", p: ["10 January 1933 lies just three weeks before the Nazi seizure of power. The mood is tense, and no one knows what will come next. We researched the history, Lilo herself and authentic documents from the period. For the KPD, we studied the Karl Liebknecht House and considered what would really have been lying on Lilo’s desk."] },
  "Set Design": { h: "Set design", p: ["Before we could present our props, we had to decide where they would be. Modelled on the Karl Liebknecht House, we designed Lilo’s desk at the district headquarters with everything that belongs there. My partner Josefin then drew it."] },
  Prozess: { h: "Process", p: ["We recreated every document in InDesign and Illustrator, from letters to identity cards. We also had to design our own stamps and membership stamps. The type comes from the typewriter, but this requires real care. Most typewriter fonts on the computer are based on much later machines. It happened to us once, and the professionals spotted it immediately."] },
  "Digital Aging": { h: "Digital ageing", p: ["On screen, a fresh stamp looks far too perfect. So we learned to age documents digitally. Sometimes a stamp is missing a little ink, sometimes the type bleeds slightly, as if the ribbon had smudged. We also often set the text slightly askew, and occasionally even individual letters, because typewriters of the time were not that precise."] },
  "Analoges Aging": { h: "Analogue ageing", p: ["Then the work continued by hand. We rubbed the edges with wax so they would look handled, rounded corners, folded and crumpled sheets and tore the edges slightly. There was a great deal of stamping and restamping, and some details were traced over with coloured pencil."],
    more: [{ h: "Paper selection", p: ["White paper was off limits, as it glows far too brightly on camera, and paper that bright hardly existed at the time anyway. Nothing could look almost a hundred years old either. The scene takes place in 1933, so the props had to look freshly printed. For the newspaper, we searched a long time for paper thin enough, while the identity cards needed thick, textured stock. Throughout, we worked closely from originals."] }] },
  Handschrift: { h: "Handwriting", p: ["I spent hours practising how people wrote at the time and tried countless scripts until I could reproduce them in ink. By now it has even rubbed off on my own handwriting a little. I used it to write letters, envelopes and the folders for the signature lists. Since not every document comes from the same person, I needed several different hands."] },
  "Finale Props": { h: "Final props", p: ["Lilo’s desk holds everything she needs on 10 January 1933. On the far left lies the file with minutes from the district headquarters, next to it her boyfriend’s passport. To the right is the Rote Fahne, printed directly at the Karl Liebknecht House, along with two coloured leaflets, another newspaper, an opened letter from her boyfriend, a completed registration form and a ballot paper for the Reichstag election.", "On the far right lies the second file, belonging to the Rote Hilfe. Below it are an application for KPD membership, a completed functionary’s card, a letter from her father and her membership card. Further down are the signature list of students from her university, a map of the Rote Hilfe’s secret meeting points, a leaflet, a police prohibition order and a letter from Lilo to her father.", "At the very bottom are the back of the passport, a collection list and the inside of her membership card with its dues stamps. Then there is her notebook, holding everything that matters, from shopping and babysitting to secret meetings with her group and appointments at KPD headquarters."] },
  "Die drei Wahlplakate": { p: ["The three KPD election posters were not on the desk but hung on the wall, calling on people to vote. They are joined by Lilo’s personal calendar with all her most important appointments. It is only filled in up to January, as everything takes place on 10 January 1933."] },
  Ausstellung: { h: "Exhibition", p: ["I attended the Berlin premiere of the fifth season of Babylon Berlin. In the summer, our props were also part of the main exhibition at HTW Berlin, where they captivated many visitors."] },
};
const csEn = s => (lang === "en" && (s.en || CS_EN[s.h] || CS_EN[(s.p || [""])[0].slice(0, 20)])) || {};
Object.assign(CS_TD, { en: { ctx: "<span class='cs-mw'>Short project week, 5th semester,</span> with Philine Krüger" } });
Object.assign(CS_BB, { en: { ctx: "<span class='cs-mw'>Semester project, 4th semester,</span> with Josefin Steiner and Schein Kollektiv" } });
Object.assign(CS_MG, {
  en: {
    ctx: "<span class='cs-mw'>End-of-semester project, with</span> Marlene Müller, supervised by Prof. Jürgen Huber",
    intro: ["In our first semester, we were asked to choose a text and, without altering it, turn it into a magazine or book. We found a text on the subject of illness.", "It became one issue of a magazine series designed specifically for doctors’ waiting rooms. The series aims to inform people in plain language and with strong visual appeal. Each issue has its own colour, but always the same yellow headline. For this issue, we chose infectious diseases."],
  },
});
const DASEIN_TEXT_EN = [
  ["How it came about", ["Dasein is a self-initiated series. I contacted several hospices and asked the nursing staff to pass on a letter to the residents. In it, I explained that I would like to take photographs and have conversations, because I wanted to understand what it feels like to stand at the end of one’s life. Anyone willing to take part could reach me through the staff. There were many refusals and two acceptances."]],
  ["The encounters", ["I spent a great deal of time with these two people. We talked about how they were feeling, what frightened them and what still brought them joy despite everything. We cried together and laughed at least as much. They showed me their rooms and the things they had brought with them, and told me what those things meant to them.", "I accompanied one of them for two weeks. The other passed away four days after our first meeting. I was with him on his last day and brought him the photographs."]],
  ["The images", ["The photographs are deliberately documentary and restrained. I wanted to stage nothing and embellish nothing, but quietly show what was there. The people, their rooms and the small things that meant something to them."]],
  ["Why", ["With Dasein, I want to give these two people a place where they are seen. A serious illness can strike anyone, often sooner than expected. The subject is sad, but it is part of life. And it showed me how much it means simply to be there. People at the end of their lives are glad when you talk to them as you would to anyone, get to know them anew and see more in them than their illness."]],
];
const pn = p => (p.nm ? p.nm[langIndex()] : p.n);
/* [Datei, Seitenverhältnis, Bildunterschrift, Extra-Klasse, Platzhaltertext]: .jpg/.webp = Bild, yt:ID = YouTube mit Zwei-Klick, sonst Video im Loop */
const csPh = ([src, r, cap, cls, label]) => {
  const m = !src
    ? ""
    : /^sw:/.test(src)
      ? `<div class="sws">${IY_COLORS.map(([n, hex, rgb, cmyk]) => `<div class="sw" style="background:${hex}"><b>${n[langIndex()]}</b><span>HEX ${hex}<br>RGB ${rgb}${cmyk ? `<br>CMYK ${cmyk}` : ""}</span></div>`).join("")}</div>`
    : /^yt:/.test(src)
      ? `<div class="vid" id="vid" data-yt="${src.slice(3)}"><button class="vplay" type="button"><i></i><span>${T("play")}</span></button><p class="ytnote">${T("ytNote")}</p></div>`
      : /\.(jpg|webp|png)$/.test(src)
        ? `<img src="${src}" alt="${label || ""}" loading="lazy" draggable="false">`
        : /^film:/.test(src)
          ? `<video src="${src.slice(5)}.mp4" poster="${src.slice(5)}.jpg" controls playsinline preload="metadata"></video>`
          : `<video src="${src}.mp4" poster="${src}.jpg" autoplay muted loop playsinline preload="${cls === "eager" ? "auto" : "metadata"}"></video>`;
  if (cls === "id")
    return `<figure class="cs-f cs-id" style="--r:${r}"><div class="idsw"><svg class="clip" viewBox="0 0 40 110" aria-hidden="true"><path d="M14 104V22a10 10 0 0 1 20 0v70a16 16 0 0 1-32 0V16" fill="none" stroke="url(#cg)" stroke-width="3.2" stroke-linecap="round"/><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#8d939a"/><stop offset=".5" stop-color="#f2f3f4"/><stop offset="1" stop-color="#7d838a"/></linearGradient></defs></svg><img src="${src}" alt="${label}" loading="lazy" draggable="false"></div></figure>`;
  return `<figure class="cs-f${cls ? " cs-" + cls : ""}" style="--r:${r}"><div class="cs-box"${label ? ` data-l="${label}"` : ""}>${m}</div>${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
};
/* Reihe gleich hoher Medien, rechtsbündig, nie höher als der Bildschirm */
const csRow = (it, cls) => `<div class="${cls}" style="--rs:${it.reduce((a, x) => a + x[1], 0)};--n:${it.length}">${it.map(csPh).join("")}</div>`;
/* Zurück-Pfeil, auf allen Projektseiten gleich */
const backBtn = href => `<a class="cs-back" href="${href}" aria-label="${T("back")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></a>`;
function caseStudy(p, ix, l, pr, nx) {
  const D0 = { td: CS_TD, bb: CS_BB, mg: CS_MG, iy: CS_IY, no: CS_NO }[p.cs],
    D = lang === "en" && D0.en ? { ...D0, ...D0.en } : D0,
    v = x => (Array.isArray(x) ? x[langIndex()] : x),
    cats = p.t.filter(i => !CATEGORIES[i].hide).map(i => `<a href="#work/cat/${i + 1}">${categoryName(i).toUpperCase()}</a>`).join(" / "),
    meta = [[T("mYear"), p.y], [T("mCat"), cats], [T("mCtx"), D.ctx], [T("mRole"), v(p.ro)], [T("mSrv"), D.lst], [T("mSw"), D.sw]].filter(x => x[1]),
    para = a => (a || []).map(t => `<p class="bal">${t}</p>`).join(""),
    media = s => {
      const it = s.items || [];
      if (s.m === "big") return `<div class="cs-m cs-big" aria-label="${s.big.join(" ")}">${s.big.map(x => `<span>${x}</span>`).join("")}</div>`;
      if (s.m === "lr") return `${csRow(it.slice(1), "cs-vids" + (s.vl ? " cs-vl" : ""))}</div><div class="cs-web" style="--r:${it[0][1]}${s.ww ? ";--wc:" + s.ww : ""}">${csPh(it[0])}</div>`;
      if (s.m === "ov") return `<div class="cs-ov">${it.map((f, i) => `<button type="button" class="cs-ds"><img src="${f}" alt="Doppelseite ${i + 1}" loading="lazy" draggable="false"></button>`).join("")}</div>`;
      if (s.m === "expo") return `<div class="cs-m cs-expo" style="--rs:${it[0][1] + it[1][1]}">${csRow(it.slice(0, 2), "cs-row")}${csPh(it[2])}</div>`;
      if (s.m === "why") return `<div class="cs-m cs-why">${csPh(it[0])}<div class="cs-stack" style="--r:${1 / (1 / it[1][1] + 1 / it[2][1])}">${csPh(it[1])}${csPh(it[2])}</div></div>`;
      if (s.m === "titles") return `<ol class="cs-m iy-ti">${IY_TITLES.map(a => `<li><b${/[가-힣]/.test(a) ? ' lang="ko"' : ""}>${a}</b></li>`).join("")}</ol>`;
      if (s.m === "map") return iyMap();
      if (s.m === "iyov") return `<div class="cs-rw cs-full iy-wide"><button type="button" class="cs-ds iy-ovb"><img src="inyeon-uebersicht.jpg" alt="${pn(p)}" loading="lazy" draggable="false"></button></div>`;
      if (s.m === "flip") return `<div class="cs-rw cs-full iy-wide">${iyBook(p)}</div>`;
      if (s.m === "stk") return `<div class="cs-m">${it.map(x => csRow([x], "cs-row")).join("")}</div>`;
      if (s.m === "col") {
        const st = a => `<div class="cs-stack" style="--r:${1 / (1 / a[0][1] + 1 / a[1][1])}">${a.map(csPh).join("")}</div>`,
          r = 1 / (1 / it[0][1] + 1 / it[1][1]) + 1 / (1 / it[2][1] + 1 / it[3][1]);
        return `<div class="cs-m cs-col" style="--rs:${r}">${st(it.slice(0, 2))}${st(it.slice(2, 4))}</div>`;
      }
      if (!s.m) return "";
      if (s.m === "pair" || s.m === "one") return csRow(it, "cs-m cs-row" + (s.cls ? " " + s.cls : "")).replace("</div></figure>", s.stamp ? `</div><img class="cs-stov" src="${s.stamp}" alt="" loading="lazy"></figure>` : "</div></figure>");
      return `<div class="cs-m cs-${s.m}">${it.map(csPh).join("")}</div>`;
    },
    sec = s0 => {
      const s = { ...s0, ...csEn(s0) };
      return secH(s);
    },
    secH = s =>
      s.m === "tool"
        ? `<section class="cs-s cs-try"><div class="cs-t"><h2>${s.h}</h2></div><div class="cs-tool"><iframe class="toolf" src="${p.tool}#${lang}" title="${pn(p)} Tool" loading="lazy"></iframe><button type="button" class="toolopen" data-tool="${p.tool}">${T("openTool")}</button></div></section>`
        : s.m === "lr"
          ? `<section class="cs-s cs-pitch"><div class="cs-pl">${text(s)}${media(s)}${rows(s)}</section>`
          : `<section class="cs-s">${text(s)}${media(s)}${rows(s)}</section>`,
    text = s => `<div class="cs-t${s.tw ? " cs-tw" : ""}">${s.h ? `<h2>${s.h}</h2>` : ""}${s.tw ? para(s.p.slice(0, 2)) + `<p class="bal">${s.p[2]}</p>` : para(s.p)}${s.days ? `<dl class="cs-days">${s.days.map((d, i) => `<dt>${lang === "en" ? "Day" : "Tag"} ${i + 1}</dt><dd>${d}</dd>`).join("")}</dl>` : ""}${para(s.p2)}${(s.more || []).map(x => `<h2 class="cs-h2b">${x.h}</h2>${para(x.p)}`).join("")}</div>`,
    rows = s => (s.rows || []).map(r => csRow(r.items, "cs-row cs-rw" + (r.full ? " cs-full" : "") + (r.wide ? " cs-wide" : "") + (r.ng ? " cs-ng" : ""))).join("");
  return `<div class="proj full cs">${backBtn("#work")}
<section class="cs-s cs-head"><div class="cs-ti"><p class="pcnt">${pad2(ix + 1)} / ${pad2(l.length)}</p><h1>${pn(p)}</h1></div><div class="cs-t">${D.intro ? [].concat(D.intro).map(t => `<p class="bal">${t}</p>`).join("") : [].concat(p.d[langIndex()]).map(t => `<p class="bal">${t}</p>`).join("")}</div>
<dl class="pdl cs-meta">${meta.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join("")}</dl>
<div class="cs-hero">${csPh(D.hero)}</div></section>
${D.pitch ? `<section class="cs-s"><div class="cs-pitchv">${csPh(D.pitch)}</div></section>` : ""}
${D.s.map(sec).join("")}
${l.length > 1 ? `<div class="pn"><a href="#work/${pr}">${T("prev")}</a><a href="#work/${nx}">${T("next")}</a></div>` : ""}</div>`;
}
/* Große Zeile: Schriftgröße so, dass die längste Zeile genau die Breite füllt, die anderen per Laufweite angeglichen */
function csBig() {
  for (const el of document.querySelectorAll(".cs-big")) {
    const sp = [...el.children],
      W = el.clientWidth;
    if (!W) continue;
    el.style.fontSize = "100px";
    sp.forEach(s => (s.style.letterSpacing = "0px"));
    const ws = sp.map(s => s.getBoundingClientRect().width),
      f = (100 * W) / Math.max(...ws);
    el.style.fontSize = f + "px";
    sp.forEach((s, i) => {
      const n = s.textContent.length;
      const ls = (W - (ws[i] * f) / 100) / Math.max(1, n - 1);
      s.style.letterSpacing = ls.toFixed(2) + "px";
      s.style.marginRight = -ls.toFixed(2) + "px";
    });
  }
}
/* Ausgeglichener Flattersatz: so wenige Zeilen wie nötig, alle Zeilen fast gleich lang */
const csCtx = document.createElement("canvas").getContext("2d");
function csBalance() {
  for (const m of document.querySelectorAll(".cs-mw")) m.closest("dl").style.maxWidth = m.offsetWidth + 1 + "px";
  for (const el of document.querySelectorAll(".bal")) {
    const src = el.dataset.src || (el.dataset.src = el.textContent);
    const cs = getComputedStyle(el),
      W = el.clientWidth;
    if (!W) continue;
    csCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const words = src.split(" "),
      w = words.map(x => csCtx.measureText(x).width),
      sp = csCtx.measureText(" ").width,
      n = words.length,
      pre = [0];
    for (const x of w) pre.push(pre[pre.length - 1] + x);
    const lw = (i, j) => pre[j] - pre[i] + sp * (j - i - 1);
    const greedy = Wt => {
      let k = 0;
      for (let i = 0; i < n; k++) {
        let j = i + 1;
        while (j < n && lw(i, j + 1) <= Wt) j++;
        i = j;
      }
      return k;
    };
    // Linksbündiger Flattersatz mit logischen Umbrüchen: so wenige Zeilen wie möglich, keine Trennungen,
    // keine Zeile endet auf einem kleinen Wort (der, und, mit …), dazu ein ruhiger, aber natürlicher Rand
    const weak = /^(er|es|sie|ich|wir|der|die|das|den|dem|des|ein|eine|einen|einem|einer|und|oder|mit|für|zu|zum|zur|in|im|an|am|auf|aus|von|vom|bei|bis|als|wie|so|ob|dass|the|a|an|and|or|of|to|in|on|at|for|with|by|from|as|that|is|my|our|I)$/i;
    const INF = 1e18,
      run = lines => {
        const cost = Array.from({ length: lines + 1 }, () => new Array(n + 1).fill(INF)),
          from = Array.from({ length: lines + 1 }, () => new Array(n + 1).fill(-1));
        cost[0][0] = 0;
        for (let k = 1; k <= lines; k++)
          for (let j = 1; j <= n; j++)
            for (let i = j - 1; i >= 0; i--) {
              const L = lw(i, j);
              if (L > W) break;
              if (cost[k - 1][i] === INF) continue;
              const last = k === lines && j === n,
                c = cost[k - 1][i] + (last ? (j - i < 2 || L < W * 0.3 ? 200 : 0) : ((W - L) / W) ** 2 * 100 + (weak.test(words[j - 1]) ? 80 : 0));
              if (c < cost[k][j]) { cost[k][j] = c; from[k][j] = i; }
            }
        const br = [];
        if (cost[lines][n] < INF) for (let k = lines, j = n; k > 0; k--) { const i = from[k][j]; br.unshift([i, j]); j = i; }
        return [cost[lines][n] + lines * 70, br];
      };
    // eine Zeile mehr ist nur erlaubt, wenn die Umbrüche dadurch deutlich logischer werden
    const g = greedy(W),
      [c1, b1] = run(g),
      [c2, b2] = run(g + 1),
      br = c2 < c1 ? b2 : b1;
    if (!br.length) { el.textContent = src; continue; }
    el.innerHTML = br.map(([i, j]) => `<span>${words.slice(i, j).join(" ")}</span>`).join("");
  }
}
addEventListener("resize", () => (csBalance(), csBig()));

/* Einheitliche Projekt-Gliederung: links Zähler, Titel, Text, Steckbrief – rechts Foto/Video */
const pad2 = n => String(n).padStart(2, "0");
function head(p, ix, l, right) {
  const txt = []
    .concat(p.d[langIndex()])
    .map(t => `<p>${String(t).replace(/\\n|\n/g, " ")}</p>`)
    .join("");
  const v = x => (x == null || x === "" ? "–" : Array.isArray(x) ? x[langIndex()] : x);
  const cats =
    p.t
      .filter(i => !CATEGORIES[i].hide)
      .map(i => `<a href="#work/cat/${i + 1}">${categoryName(i).toUpperCase()}</a>`)
      .join(" / ") || "–";
  const rows = [
    [T("mYear"), v(p.y)],
    [T("mCat"), cats],
    [T("mCtx"), v(p.fr || p.nt)],
    [T("mRole"), v(p.ro)],
    [T("mSw"), v(p.sw)],
  ];
  return `<div class="pin${p.vs ? " pinc" : ""}"><div class="pinl"><p class="pcnt">${pad2(ix + 1)} / ${pad2(l.length)}</p><h1>${pn(p)}</h1>
 <div class="pcols"><div class="ptxt">${txt}</div><dl class="pdl">${rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join("")}</dl></div></div>
 <div class="pinr">${right}</div></div>`;
}
const DASEIN_TEXT = [
  ["Wie es dazu kam", ["Dasein ist eine freie Serie. Ich habe mehrere Hospize angeschrieben und über die Pflegekräfte einen Brief an die Bewohner*innen weitergeben lassen. Darin stand, dass ich gern fotografieren und Gespräche führen möchte, weil ich verstehen will, wie es sich anfühlt, am Ende des Lebens zu stehen. Wer sich darauf einlassen wollte, konnte sich über die Pflegekräfte bei mir melden. Es kamen viele Absagen und zwei Zusagen."]],
  ["Die Begegnungen", ["Mit diesen beiden Menschen habe ich viel Zeit verbracht. Wir haben darüber gesprochen, wie es ihnen geht, was ihnen Angst macht und was ihnen trotz allem noch Freude bereitet. Wir haben zusammen geweint und mindestens genauso viel gelacht. Sie haben mir ihre Zimmer gezeigt, die Dinge, die sie mitgebracht haben, und erzählt, was ihnen daran wichtig ist.", "Eine der beiden habe ich zwei Wochen lang begleitet. Der andere starb vier Tage nach unserem ersten Treffen. An seinem letzten Tag war ich noch bei ihm und habe ihm die Fotos gebracht."]],
  ["Die Bilder", ["Die Fotos sind bewusst dokumentarisch und zurückhaltend. Ich wollte nichts inszenieren und nichts beschönigen, sondern leise zeigen, was da ist. Die Menschen, ihre Räume und die kleinen Dinge, die ihnen etwas bedeuten."]],
  ["Warum", ["Mit Dasein möchte ich diesen beiden Menschen einen Ort geben, an dem sie gesehen werden. Eine schwere Krankheit kann jeden treffen, oft schneller als gedacht. Das Thema ist traurig, aber es gehört zum Leben dazu. Und es hat mir gezeigt, wie viel es bedeutet, einfach da zu sein. Menschen am Lebensende freuen sich, wenn man ganz normal mit ihnen redet, sie neu kennenlernt und in ihnen mehr sieht als ihre Krankheit."]],
];
const DASEIN_SERIES = [
  "person1_01",
  "person1_02",
  "person1_03",
  "person1_05",
  "person1_04",
  "person2_02",
  "person2_05",
  "person2_03",
  "person2_01",
  "person2_04",
];
const meta = p => tags(p) + (p.y ? ", " + p.y : "");
function fashion(p, back, ix, l, pr, nx) {
  const f = (src, c, cls = "") =>
      `<figure class="fsf ${cls}" style="${c}"><div class="cur"><img class="zoom" src="${src}" alt="${pn(p)}" loading="lazy" decoding="async" draggable="false"></div></figure>`,
    u = n => `fs${String(n).padStart(2, "0")}.jpg?v=2`;
  const look = (no, label, body) =>
    `<section class="look"><div class="lookh"><span class="lookn">${no}</span><span class="lookl">${label}</span></div><div class="fsg">${body}</div></section>`;
  return `<div class="proj full fsp">${back}
 ${head(p, ix, l, `<img class="zoom" src="${MEDIA.ph_02.u}" alt="${pn(p)}">`)}
 ${look(
   "01",
   "Look",
   f(u(2), "grid-column:2/8") +
     f(u(1), "grid-column:9/12;margin-top:34vh") +
     f(MEDIA.ph_02.u, "grid-column:1/5;margin-top:22vh") +
     f(u(4), "grid-column:5/9;margin-top:30vh") +
     f(u(5), "grid-column:9/13;margin-top:38vh") +
     f(u(3), "grid-column:4/10;margin-top:24vh"),
 )}
 ${look(
   "02",
   "Look",
   f(u(6), "grid-column:1/6") +
     f(u(7), "grid-column:7/12;margin-top:26vh") +
     f(u(11), "grid-column:2/5;margin-top:36vh") +
     f(u(8), "grid-column:6/12;margin-top:18vh") +
     f(u(9), "grid-column:3/7;margin-top:22vh") +
     f(u(10), "grid-column:8/12;margin-top:34vh"),
 )}
 ${l.length > 1 ? `<div class="pn"><a href="#work/${pr}">${T("prev")}</a><a href="#work/${nx}">${T("next")}</a></div>` : ""}</div>`;
}
function lightbox(im, after) {
  const box = $("#lb"),
    big = box.querySelector("img");
  big.src = im.src;
  big.alt = im.alt;
  box.classList.add("on");
  box.setAttribute("aria-hidden", "false");
  const close = () => {
    box.classList.remove("on");
    box.setAttribute("aria-hidden", "true");
    removeEventListener("keydown", onKey);
    after && after();
  };
  const onKey = e => {
    if (e.key === "Escape") close();
  };
  box.onclick = close;
  addEventListener("keydown", onKey);
}
/* Inyeon: Cover im Header, Video, Übersicht, Blätterbuch (ziehen oder klicken) */
const INYEON_TEXTS = {
  en: {
    flip: "Leaf through it yourself",
    hint: "Drag a page or click it to turn",
    cover: "Cover",
    prev: "Previous page",
    next: "Next page",
  },
  de: {
    flip: "Selbst durchblättern",
    hint: "Seite ziehen oder anklicken zum Umblättern",
    cover: "Cover",
    prev: "Vorherige Seite",
    next: "Nächste Seite",
  },
};
Object.assign(TEXTS.en, { cats: "Categories" });
Object.assign(TEXTS.de, { cats: "Kategorien" });
const INYEON_PAGES = 25,
  inyeonPage = n => `inyeon-p${String(n).padStart(2, "0")}.jpg`;
function iyBook(p) {
  const t = INYEON_TEXTS[lang] || INYEON_TEXTS.en,
    leaves = [];
  for (let k = 0; 2 * k + 1 <= INYEON_PAGES; k++) {
    const f = 2 * k + 1,
      b = f + 1 <= INYEON_PAGES ? f + 1 : 0;
    leaves.push(
      `<div class="iyb-leaf" data-k="${k}"><div class="iyb-f fr"><img src="${inyeonPage(f)}" alt="${f === 1 ? t.cover : f}" loading="lazy" draggable="false"><i class="sh"></i></div>${b ? `<div class="iyb-f bk"><img src="${inyeonPage(b)}" alt="${b}" loading="lazy" draggable="false"><i class="sh"></i></div>` : ""}</div>`,
    );
  }
  return `<div class="iyb" id="iyb" tabindex="0" role="group" aria-label="${pn(p)} ${t.flip}">
  <div class="iyb-stage"><div class="iyb-book" id="iybk"><div class="iyb-base"><i class="bl"></i><i class="br"></i></div>${leaves.join("")}</div></div>
  <div class="iyb-ctl"><button type="button" class="iyb-btn" data-d="-1" aria-label="${t.prev}">←</button><span class="iyb-n" id="iybn"></span><button type="button" class="iyb-btn" data-d="1" aria-label="${t.next}">→</button></div>
  <p class="iyb-hint">${t.hint}</p></div>`;
}
/* Beispielseite wie eine Mindmap beschriftet, auf dem Handy mit Nummern und Liste darunter */
function iyMap() {
  const W = 1600, H = 1080, x0 = 210, y0 = 150, w = 1180, h = 837, en = lang === "en";
  const parts = IY_PARTS.map(([de, e, fx, fy, side], i) => {
    const px = x0 + fx * w, py = y0 + fy * h,
      lx = side === "l" ? x0 - 30 : side === "r" ? x0 + w + 30 : px,
      ly = side === "o" ? y0 - 50 : py;
    return `<g><line x1="${side === "l" ? lx + 12 : side === "r" ? lx - 12 : px}" y1="${side === "o" ? ly + 12 : ly}" x2="${px}" y2="${py}"/><circle cx="${px}" cy="${py}" r="6"/><text class="iy-lb" x="${lx}" y="${side === "o" ? ly : ly + 8}" text-anchor="${side === "l" ? "end" : side === "r" ? "start" : "middle"}">${en ? e : de}</text><g class="iy-no"><circle cx="${px}" cy="${py}" r="30"/><text x="${px}" y="${py + 11}" text-anchor="middle">${i + 1}</text></g></g>`;
  });
  return `<figure class="cs-rw cs-full iy-map"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${en ? "Structure of a spread" : "Aufbau einer Doppelseite"}"><image href="iy-beispiel.jpg" x="${x0}" y="${y0}" width="${w}" height="${h}"/>${parts.join("")}</svg><ol class="iy-leg">${IY_PARTS.map(x => `<li>${en ? x[1] : x[0]}</li>`).join("")}</ol></figure>`;
}
function iyInit() {
  const root = $("#iyb"),
    book = $("#iybk");
  if (!root || !book) return;
  document
    .querySelectorAll("#project .iy-ovb img")
    .forEach(im => (im.parentNode.onclick = () => lightbox(im)));
  const t = INYEON_TEXTS[lang] || INYEON_TEXTS.en,
    leaves = [...book.querySelectorAll(".iyb-leaf")],
    last = leaves.length - 1,
    bl = book.querySelector(".bl"),
    num = $("#iybn");
  let cur = 0,
    act = null,
    raf = 0,
    drag = null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function draw() {
    leaves.forEach((lf, k) => {
      const p = act && act.k === k ? act.p : k < cur ? 1 : 0;
      lf.style.transform = `perspective(2600px) rotateY(${(-180 * p).toFixed(2)}deg)`;
      lf.style.zIndex = act && act.k === k ? 100 : p >= 0.5 ? k + 1 : 60 - k;
      const fs = lf.querySelector(".fr .sh"),
        bs = lf.querySelector(".bk .sh");
      if (fs) fs.style.opacity = (clamp(p * 2, 0, 1) * 0.5).toFixed(3);
      if (bs) bs.style.opacity = (clamp((1 - p) * 2, 0, 1) * 0.5).toFixed(3);
    });
    const p0 = act && act.k === 0 ? act.p : cur > 0 ? 1 : 0;
    book.style.transform = `translateX(${(-25 * (1 - p0)).toFixed(3)}%)`;
    bl.style.opacity = p0.toFixed(3);
    const s = act ? (act.p > 0.5 ? act.k + 1 : act.k) : cur;
    num.textContent = s === 0 ? t.cover : `${2 * s} – ${2 * s + 1} / ${INYEON_PAGES}`;
  }
  function settle() {
    if (!act) return;
    cancelAnimationFrame(raf);
    cur = act.to ? act.k + 1 : act.k;
    act = null;
    draw();
  }
  function tween(to) {
    act.to = to;
    const from = act.p,
      d = Math.abs(to - from),
      dur = reduce ? 0 : 200 + 650 * d,
      t0 = performance.now();
    const step = now => {
      const u = dur ? Math.min(1, (now - t0) / dur) : 1,
        e = 1 - Math.pow(1 - u, 3);
      act.p = from + (to - from) * e;
      draw();
      if (u < 1) raf = requestAnimationFrame(step);
      else settle();
    };
    raf = requestAnimationFrame(step);
  }
  function go(d) {
    settle();
    if (d > 0 && cur < last) {
      act = { k: cur, p: 0 };
      tween(1);
    } else if (d < 0 && cur > 0) {
      act = { k: cur - 1, p: 1 };
      tween(0);
    }
  }
  const geo = () => {
    const r = book.getBoundingClientRect();
    return { spine: r.left + r.width / 2, half: r.width / 2 };
  };
  const pos = (x, g) => Math.acos(clamp((x - g.spine) / g.half, -1, 1)) / Math.PI;
  book.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    settle();
    const g = geo(),
      fwd = e.clientX >= g.spine;
    if (fwd ? cur >= last : cur <= 0) return;
    const base = pos(e.clientX, g);
    drag = {
      fwd,
      g,
      x0: e.clientX,
      base,
      k: fwd ? cur : cur - 1,
      sc: 1 / Math.max(0.35, Math.abs(1 - 2 * base)),
      mv: false,
    };
    try {
      book.setPointerCapture(e.pointerId);
    } catch (_) {}
    book.classList.add("grab");
  });
  book.addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.mv && Math.abs(e.clientX - drag.x0) < 6) return;
    if (!drag.mv) {
      drag.mv = true;
      act = { k: drag.k, p: drag.fwd ? 0 : 1 };
    }
    const q = (pos(e.clientX, drag.g) - drag.base) * drag.sc;
    act.p = clamp((drag.fwd ? 0 : 1) + q, 0, 1);
    drag.x = e.clientX;
    draw();
  });
  const up = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    book.classList.remove("grab");
    if (!d.mv) {
      go(d.fwd ? 1 : -1);
      return;
    }
    const dx = (d.x ?? d.x0) - d.x0,
      done = d.fwd ? act.p > 0.5 || dx < -0.25 * d.g.half : act.p < 0.5 || dx > 0.25 * d.g.half;
    tween(d.fwd ? (done ? 1 : 0) : done ? 0 : 1);
  };
  book.addEventListener("pointerup", up);
  book.addEventListener("pointercancel", up);
  root.querySelectorAll(".iyb-btn").forEach(b => (b.onclick = () => go(+b.dataset.d)));
  root.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  });
  draw();
}
function propsInit() {
  const v = $("#vid");
  // Zwei-Klick-Lösung: Erst nach dem Klick wird der Player von youtube-nocookie.com geladen
  if (v)
    v.querySelector(".vplay").onclick = () => {
      const id = encodeURIComponent(v.dataset.yt);
      if (!/^https?:$/.test(location.protocol)) {
        window.open("https://www.youtube.com/watch?v=" + id, "_blank", "noopener,noreferrer");
        return;
      }
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      f.title = "Babylon Berlin – Trailer";
      f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      v.replaceChildren(f);
      v.classList.add("on");
    };
  document.querySelectorAll("#project .bbslt").forEach(t => {
    let d = 0,
      x0 = 0,
      s0 = 0,
      mv = 0;
    t.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      d = 1;
      mv = 0;
      x0 = e.clientX;
      s0 = t.scrollLeft;
      t.style.scrollSnapType = "none";
      e.preventDefault();
    });
    addEventListener("pointermove", e => {
      if (!d) return;
      mv = Math.max(mv, Math.abs(e.clientX - x0));
      t.scrollLeft = s0 - (e.clientX - x0);
    });
    addEventListener("pointerup", () => {
      if (!d) return;
      d = 0;
      t.style.scrollSnapType = "";
      t.dataset.mv = mv;
    });
  });
  document.querySelectorAll("#project .zoom").forEach(
    im =>
      (im.onclick = () => {
        const t = im.closest(".bbslt");
        if (t && +t.dataset.mv > 6) {
          t.dataset.mv = 0;
          return;
        }
        lightbox(im);
      }),
  );
}
function photo(p, back, ix, l, pr, nx) {
  const paras = p.d[langIndex()].map(t => `<p>${t.replace(/\\n|\n/g, " ")}</p>`).join(""),
    img = (k, i) => `<img src="${MEDIA[k].u}" alt="${pn(p)} ${i + 1}" draggable="false">`;
  return `<div class="proj full">${back}
 ${head(p, ix, l, `<div class="hbox" id="hbox"><img class="phero" src="${MEDIA[p.hero || p.im].u}" alt="${pn(p)}"><img class="hpop" src="${MEDIA.IMG_1073.u}" alt="${T("expo")}"></div>`)}
 <div class="expo"><div class="ex2"><div class="ov" id="ov">${DASEIN_SERIES.map((k, i) => `<div class="rv ${i < 5 ? "r1" : "r2"}" style="--d:${(i % 5) * 0.07 + Math.floor(i / 5) * 0.12}s;--i:${i % 5}">${img(k, i)}</div>`).join("")}</div></div></div>
 <div class="cs ds-txt"><section class="cs-s"><div class="cs-t">${(lang === "en" ? DASEIN_TEXT_EN : DASEIN_TEXT).map(([h, ps], i) => `<h2${i ? ' class="cs-h2b"' : ""}>${h}</h2>${ps.map(t => `<p class="bal">${t}</p>`).join("")}`).join("")}</div></section></div>
 <div class="car"><div class="track" id="track">${DASEIN_SERIES.map((k, i) => `<div class="ti">${img(k, i)}</div>`).join("")}</div><button class="swipe" id="swipe">${T("swipeClick")}</button></div>
 ${l.length > 1 ? `<div class="pn"><a href="#work/${pr}">${T("prev")}</a><a href="#work/${nx}">${T("next")}</a></div>` : ""}</div>`;
}
function reveal() {
  const els = document.querySelectorAll("#project .rv");
  if (!("IntersectionObserver" in window)) return els.forEach(e => e.classList.add("in"));
  const io = new IntersectionObserver(
    es =>
      es.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  els.forEach(e => io.observe(e));
}
let auto = null;
function carousel() {
  const t = $("#track");
  let x0 = 0,
    s0 = 0,
    down = false;
  const step = () => {
    const it = t.querySelector(".ti");
    if (!it) return;
    const w = it.getBoundingClientRect().width + 16,
      end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    t.scrollTo({
      left: end ? 0 : Math.round((t.scrollLeft + w) / w) * w,
      behavior: reduce ? "auto" : "smooth",
    });
  };
  const start = () => {
    clearInterval(auto);
    auto = setInterval(() => {
      if (!document.contains(t)) return clearInterval(auto);
      if (!down && !document.hidden) step();
    }, 5000);
  };
  let vis = false;
  clearInterval(auto);
  t.scrollLeft = 0;
  const run = () => {
    if (vis) start();
    else clearInterval(auto);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      es => {
        vis = es[0].isIntersecting;
        run();
        if (!document.contains(t)) io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(t);
  } else {
    vis = true;
    run();
  }
  $("#swipe").onclick = () => {
    step();
    run();
  };
  let moved = 0;
  t.addEventListener("pointerdown", e => {
    moved = e.clientX;
  });
  t.addEventListener("click", e => {
    const im = e.target.closest(".ti img");
    if (!im || Math.abs(e.clientX - moved) > 6) return;
    clearInterval(auto);
    lightbox(im, run);
  });
  ["pointerdown", "touchstart"].forEach(ev => t.addEventListener(ev, run, { passive: true }));
  t.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    down = true;
    x0 = e.clientX;
    s0 = t.scrollLeft;
    t.classList.add("drag");
  });
  addEventListener("pointermove", e => {
    if (down) t.scrollLeft = s0 - (e.clientX - x0);
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    t.classList.remove("drag");
  });
}
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Mobile: Menü, Tool im Vollbild */
{
  const mb = document.getElementById("mbtn"),
    mm = document.getElementById("mmenu");
  const set = o => {
    document.body.classList.toggle("mopen", o);
    mb.setAttribute("aria-expanded", o);
    mm.setAttribute("aria-hidden", !o);
  };
  mb.onclick = () => {
    lp.classList.remove("on");
    set(!document.body.classList.contains("mopen"));
  };
  const lb = document.getElementById("lbtn"),
    lp = document.getElementById("lpop");
  lb.onclick = e => {
    e.stopPropagation();
    const o = !lp.classList.contains("on");
    lp.classList.toggle("on", o);
    lb.setAttribute("aria-expanded", o);
  };
  lp.addEventListener("click", e => {
    if (e.target.closest("button")) setTimeout(() => lp.classList.remove("on"), 150);
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".mright")) lp.classList.remove("on");
  });
  mm.addEventListener("click", e => {
    if (e.target.closest("a")) set(false);
  });
  addEventListener("hashchange", () => set(false));
  const ov = document.getElementById("toolov"),
    fr = document.getElementById("toolfr");
  document.addEventListener("click", e => {
    const b = e.target.closest(".toolopen");
    if (!b) return;
    fr.src = b.dataset.tool + "#" + (lang === "de" ? "de" : "en");
    ov.classList.add("on");
    ov.setAttribute("aria-hidden", "false");
    document.body.classList.add("toolon");
  });
  document.getElementById("toolx").onclick = () => {
    ov.classList.remove("on");
    ov.setAttribute("aria-hidden", "true");
    document.body.classList.remove("toolon");
    fr.src = "about:blank";
  };
}
/* Startseite: welcome wird weiß auf Schwarz getippt, die Buchstaben lösen sich und laufen aufrecht als Ladebogen.
   Nach dem ersten Bogen wird alles weiß, danach springen die Buchstaben weg und das Milchglas wird klar. */
const Splash = (() => {
  const el = $("#splash");
  // welcome: Breite, Höhe, Grundlinie, Oberkante, Neigung, Buchstabengrenzen (in SVG-Einheiten)
  const WD = { w: 530, h: 194, b: 174, top: 18, t: 0.2, e: [101, 159.5, 198.5, 257.5, 321.5, 426, 522], s0: 4 };
  const N = WD.e.length, MID = (WD.top + WD.b) / 2;
  const CEN = [[72.5, 116.5], [142, 116.5], [194, 96.5], [241.5, 116.5], [302, 116.5], [383.5, 116.5], [469.5, 116.5]]; // Mitte jedes Buchstabens
  const L = [];
  for (let i = 0; i < N; i++) {
    const c0 = i ? WD.e[i - 1] : WD.s0, c1 = WD.e[i];
    const x = document.createElement("i");
    x.className = "sp-l";
    el.appendChild(x);
    L.push({ x, c0, c1, cx: CEN[i][0], cy: CEN[i][1] });
  }
  const ph = Math.random() * 10;
  let timers = [], raf = 0, T0 = 0, shown = 0, fly = null;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  // Zeiten in ms
  const TYPE = 400, GATHER = 1350, LOOP = 2450, CYC = 2600, ROT = 1750, CL = 2150, CLD = 260;
  const LIGHT = LOOP + CYC, GO = LOOP + 2 * CYC, END = GO + 1500;
  const smooth = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const io = u => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const sine = u => (u <= 0 ? 0 : u >= 1 ? 1 : (1 - Math.cos(Math.PI * u)) / 2);
  const deg = Math.PI / 180, ARC = 270 * deg, MINA = 110 * deg, TURN = 200 * deg;
  // Ladekreis im Rhythmus des Beispiels: 2 s drehen (ein Viertel frei), 0,5 s Pause,
  // dann in 0,5 s zieht das Ende nach vorne, der Bogen schließt sich und öffnet sich gleich wieder mit neuer Lücke.
  function arcAt(lt) {
    let tail = Math.PI, head = Math.PI + ARC;
    if (lt <= 0) return [tail, head];
    const c = Math.floor(lt / CYC), u = lt - c * CYC, per = TURN + (ARC - MINA);
    const off = c * per + TURN * sine(u / ROT);
    const at = (ARC - MINA) * io((u - CL) / CLD), ah = (ARC - MINA) * io((u - CL - 180) / CLD);
    return [tail + off + at, head + off + ah];
  }
  function frame(now) {
    const ms = now - T0, W = innerWidth, H = innerHeight;
    const A = W > 900 ? W * 0.07 : W * 0.14; // Höhe Oberlänge bis Grundlinie
    const k = A / (WD.b - WD.top), ww = WD.w * k, wh = WD.h * k;
    const X0 = W / 2 - ww / 2, Y0 = H / 2 - MID * k;
    const R = Math.min(W, H) * (W > 900 ? 0.11 : 0.2), S = 0.62;
    L.forEach((l, i) => {
      const g = sine((ms - GATHER - i * 30) / 900);
      const hx = X0 + l.cx * k, hy = Y0 + l.cy * k; // Platz im Wort
      const [ta, he] = arcAt(ms - LOOP), th = ta + ((he - ta) * i) / (N - 1);
      const tx = W / 2 + R * Math.cos(th), ty = H / 2 + R * Math.sin(th);
      const wob = g * A * 0.018, tt = ms / 1000;
      let dx = (tx - hx) * g + Math.sin(tt * 7.1 + i * 1.7 + ph) * wob;
      let dy = (ty - hy) * g + Math.cos(tt * 6.3 + i * 2.3 + ph) * wob;
      // Abflug: jeder Buchstabe springt hoch und fliegt in eine andere Richtung weg
      if (ms >= GO) {
        if (!fly) fly = L.map(() => [(Math.random() - 0.5) * W * 1.1, -(0.9 + Math.random() * 0.7) * H]);
        const s = (ms - GO) / 1000, [vx, vy] = fly[i];
        dx += vx * s;
        dy += vy * s + 0.5 * (2.6 * H) * s * s;
      }
      const sc = 1 + (S - 1) * g;
      const st = l.x.style;
      if (l.key !== W + "x" + H) {
        l.key = W + "x" + H;
        st.width = ww + "px";
        st.height = wh + "px";
        st.left = X0 + "px";
        st.top = Y0 + "px";
        st.transformOrigin = `${l.cx * k}px ${l.cy * k}px`;
        const b = WD.b * k, t = WD.t, c0 = l.c0 * k, c1 = (i === N - 1 ? l.c1 + 30 : l.c1) * k;
        st.clipPath = `polygon(${c0 + t * b}px 0,${c1 + t * b}px 0,${c1 - t * (wh - b)}px ${wh}px,${c0 - t * (wh - b)}px ${wh}px)`;
      }
      st.transform = `translate3d(${dx}px,${dy}px,0) scale(${sc})`;
      const vis = i < shown ? "visible" : "hidden";
      if (st.visibility !== vis) st.visibility = vis;
    });
    raf = requestAnimationFrame(frame);
  }
  function play() {
    stop();
    el.className = "on";
    shown = 0;
    fly = null;
    L.forEach(l => (l.key = ""));
    T0 = performance.now();
    raf = requestAnimationFrame(frame);
    let t = TYPE;
    for (let i = 1; i <= N; i++) {
      t += 50 + Math.random() * 60;
      const n = i;
      at(t, () => (shown = n));
    }
    at(LIGHT, () => el.classList.add("lt")); // nach dem ersten Ladekreis von Schwarz zu Weiß
    at(GO, () => el.classList.add("go"));
    at(END, stop);
  }
  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    cancelAnimationFrame(raf);
    el.className = "";
  }
  return { play, stop };
})();

function route(fromLang) {
  const h = location.hash.slice(1),
    m0 = h.match(/^work\/(\d+)$/),
    c0 = h.match(/^work\/cat\/(\d+)$/),
    m = m0 && PROJECTS[m0[1] - 1] ? m0 : null,
    c = c0 && CATEGORIES[c0[1] - 1] ? c0 : null;
  const isHome = h === "" || h === "home";
  const id = m
      ? "project"
      : c
        ? "work"
        : ["work", "about", "contact"].includes(h)
          ? h
          : "work",
    wk = ["work", "project"].includes(id);
  if (m) {
    project(+m[1]);
    if (PROJECTS[m[1] - 1].iy) iyInit();
    if (PROJECTS[m[1] - 1].hd || PROJECTS[m[1] - 1].after || PROJECTS[m[1] - 1].vs || PROJECTS[m[1] - 1].fs)
      propsInit();
    if (PROJECTS[m[1] - 1].fs) {
      const fl = document.querySelectorAll("#project .fsf");
      if (reduce || !("IntersectionObserver" in window)) fl.forEach(e => e.classList.add("on"));
      else {
        const io = new IntersectionObserver(
          es =>
            es.forEach(x => {
              if (x.isIntersecting) {
                x.target.classList.add("on");
                io.unobserve(x.target);
              }
            }),
          { rootMargin: "0px 0px -10% 0px" },
        );
        fl.forEach(e => io.observe(e));
      }
    }
    if (PROJECTS[m[1] - 1].pr) {
      propsInit();
      reveal();
    }
    if (PROJECTS[m[1] - 1].ph) {
      carousel();
      reveal();
      {
        const ov = $("#ov");
        if (ov) {
          if (reduce || !("IntersectionObserver" in window)) ov.classList.add("on");
          else {
            const io = new IntersectionObserver(
              es =>
                es.forEach(x => {
                  if (x.isIntersecting) {
                    setTimeout(() => ov.classList.add("on"), 500);
                    io.disconnect();
                  }
                }),
              { threshold: 0.5 },
            );
            io.observe(ov);
          }
        }
      }
      const hb = $("#hbox");
      if (hb)
        hb.onclick = () => {
          if (!matchMedia("(hover:hover)").matches) hb.classList.toggle("pop");
        };
    }
  }
  if (id === "work") {
    activeCategory = c ? +c[1] - 1 : null;
    lastCat = activeCategory;
    work();
  }
  document.body.classList.toggle("rose", id === "contact");
  document.body.classList.toggle("bbl", !!(m && PROJECTS[m[1] - 1].pr));
  document.documentElement.style.setProperty("--hh", document.querySelector("header").offsetHeight + "px");
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === id));
  if (!isHome) Splash.stop();
  else if (fromLang !== true) Splash.play(); // Sprachwechsel spielt es nicht erneut
  document.querySelectorAll("#nav a,.mm-nav a").forEach(a => {
    const on = a.getAttribute("href") === "#" + (wk ? "work" : id);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  document.body.classList.toggle("wk", id === "work");
  document.body.classList.toggle("wkall", id === "work" && !c);

  if (id === "about") document.fonts.ready.then(csBalance);
  document.title =
    isHome
      ? "Jennifer Brunner, Portfolio"
      : (m ? PROJECTS[m[1] - 1].n : c ? categoryName(c[1] - 1) : id[0].toUpperCase() + id.slice(1)) + " — Jennifer Brunner";
  scrollTo(0, 0);
}
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-t]").forEach(e => (e.innerHTML = T(e.dataset.t)));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === l));
  route(true);
}
document.querySelectorAll(".lang").forEach(
  x =>
    (x.onclick = e => {
      const b = e.target.closest("button");
      if (b) setLang(b.dataset.l);
    }),
);
addEventListener("hashchange", route);
try {
  history.scrollRestoration = "manual";
} catch (e) {}
addEventListener("load", () => setTimeout(() => scrollTo(0, 0), 0));
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
  const h = a.getAttribute("href");
  if (h.length < 2) return;
  e.preventDefault();
  if (location.hash === h) route();
  else location.hash = h.slice(1);
});
setLang(lang);
if (!location.hash || location.hash === "#home") Splash.play(); // beim ersten Öffnen

/* Kontaktformular: Versand über FormSubmit, bei Fehler öffnet sich das E-Mail-Programm */
const MAIL = "j.brunner7@web.de";
$("#cform").noValidate = true; // eigene Prüfung statt Browser-Meldungen
$("#cform").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target,
    m = $("#cmsg"),
    btn = f.querySelector(".send");
  if (f._honey.value) return;
  let bad = false;
  f.querySelectorAll(".err").forEach(x => x.classList.remove("err"));
  ["name", "email", "herkunft", "anliegen"].forEach(n => {
    const el = f[n];
    if (!el.value.trim() || (n === "email" && !el.checkValidity())) {
      el.closest(".fld").classList.add("err");
      bad = true;
    }
  });
  if (!f.einverstanden.checked) {
    f.einverstanden.closest(".ok").classList.add("err");
    bad = true;
  }
  if (bad) {
    m.textContent = T("missing");
    return;
  }
  const d = {
    Name: f.name.value.trim(),
    "E-Mail": f.email.value.trim(),
    Herkunft: f.herkunft.value.trim(),
    "Unternehmen / Studio": f.organisation.value.trim() || "–",
    Anfrage: "Love letter",
    Anliegen: f.anliegen.value.trim(),
  };
  btn.disabled = true;
  m.textContent = T("sending");
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + MAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...d,
        _subject: "Portfolio-Anfrage: " + d.Anfrage + " – " + d.Name,
        _replyto: d["E-Mail"],
        _template: "table",
        _captcha: "false",
      }),
    });
    if (!r.ok) throw 0;
    f.reset();
    m.textContent = T("sent");
  } catch (err) {
    m.textContent = T("fail");
    const body = Object.entries(d)
      .map(([k, v]) => k + ": " + v)
      .join("\n");
    location.href =
      "mailto:" +
      MAIL +
      "?subject=" +
      encodeURIComponent("Portfolio-Anfrage: " + d.Anfrage + " – " + d.Name) +
      "&body=" +
      encodeURIComponent(body);
  } finally {
    btn.disabled = false;
  }
});
