export const UNIT_PRICE = 10990;

export const formulas = [
  {
    id: "mentas",
    name: "Mentás Frissesség",
    character: "Friss",
    line: "Hűvös, tiszta menta, amikor egy friss pillanat kell.",
    herbs: "Ökörfarkkóró · Kakukkfű · Menta",
    ingredients: "Ökörfarkkóró, kakukkfű, menta, mentol, növényi glicerin, tisztított víz.",
    note: "A nappal közepére, amikor valami hűvös és tiszta aromát szeretnél.",
    image: "/brand/p4.webp",
    tone: "sage" as const,
  },
  {
    id: "kaves",
    name: "Kávés Aroma",
    character: "Élénk",
    line: "Kávé, guarana és zöld tea. A reggel mellé, vagy a délutáni holtpontra.",
    herbs: "Guarana · Zöld tea · Kávébab · Mentol",
    ingredients: "Guarana kivonat, zöld tea kivonat, kávébab aroma, mentol, növényi glicerin, tisztított víz.",
    note: "Élénkebb karakter. Ugyanaz a karcsú inhalátor, más aroma.",
    image: "/brand/p2.webp",
    tone: "gold" as const,
  },
  {
    id: "harmonia",
    name: "Gyógynövényes Harmónia",
    character: "Földes",
    line: "Klasszikus gyógynövények, nyugodt, földes karakter.",
    herbs: "Máriatövis · Articsóka · Gyermekláncfű · Kamilla",
    ingredients: "Máriatövis, articsóka, gyermekláncfű, kamilla, növényi glicerin, tisztított víz.",
    note: "Annak, aki a lágyabb, földesebb gyógynövényes aromát keresi.",
    image: "/brand/p3.webp",
    tone: "paper" as const,
  },
  {
    id: "levendula",
    name: "Levendulás Nyugalom",
    character: "Esti",
    line: "Levendula és kamilla az esti lelassuláshoz.",
    herbs: "Levendula · Kamilla · Ashwagandha",
    ingredients: "Levendula, kamilla, ashwagandha, növényi glicerin, tisztított víz.",
    note: "Lágy, virágos karakter, amikor a napot le szeretnéd tenni.",
    image: "/brand/p1.webp",
    tone: "sage" as const,
  },
] as const;

export type FormulaId = (typeof formulas)[number]["id"];

export const bundles = [
  {
    id: "11",
    label: "1+1",
    paid: 1,
    free: 1,
    blurb: "Két inhalátor. Egyet fizetsz.",
  },
  {
    id: "22",
    label: "2+2",
    paid: 2,
    free: 2,
    blurb: "Négy inhalátor. Kettőt fizetsz.",
  },
  {
    id: "33",
    label: "3+3",
    paid: 3,
    free: 3,
    blurb: "Hat inhalátor. Hármat fizetsz.",
  },
] as const;

export type BundleId = (typeof bundles)[number]["id"];

export const reasons = [
  {
    title: "Négy karakter, nem egy általános illat",
    body: "Menta, kávé, klasszikus gyógynövény vagy levendula. A nap különböző pillanataihoz más aroma illik, és a csomagban keverheted őket.",
  },
  {
    title: "Gyógynövény, amit el is olvashatsz",
    body: "Minden formulán ott a növény. Ökörfarkkóró és menta, guarana és kávé, máriatövis és kamilla, levendula és ashwagandha.",
  },
  {
    title: "Zsebben elfér",
    body: "Karcsú forma, egy darab. Nem kell hozzá külön készülék. Otthon az asztalon, útközben a táskában.",
  },
  {
    title: "Magyar készítés, 30 nap",
    body: "Hazai fejlesztés és raktár. Ha az aroma mégsem a tiéd, 30 napon belül visszakérheted a vételárat.",
  },
];

export const faqs = [
  {
    q: "Hogyan használd?",
    a: "Vedd elő, és lélegezz át rajta néhány nyugodt alkalommal. Nincs hozzá összeszerelés. Otthon és útközben ugyanígy működik.",
  },
  {
    q: "Melyik formulát válasszam?",
    a: "A Mentás Frissesség hűvös és tiszta. A Kávés Aroma élénkebb, a reggeli kávé mellé vagy a délutánra. A Gyógynövényes Harmónia földes, klasszikus. A Levendulás Nyugalom lágy, az esti órákra. A csomagban bármelyiket keverheted.",
  },
  {
    q: "Hogyan működik az 1+1?",
    a: "A páros ajánlatnál a második ugyanannyi darab ajándék. 1+1: két inhalátor, egy áráért. 2+2: négy darab, két áráért. 3+3: hat darab, három áráért. A formulákat te válogatod össze.",
  },
  {
    q: "Mi történik, ha mégsem tetszik?",
    a: "30 napos pénzvisszafizetési garancia. Ha nem a te aromád, a vételárat a feltételek szerint visszakérheted.",
  },
  {
    q: "Mikor érkezik, és hogyan fizetek?",
    a: "Magyarországi kiszállítás, jellemzően 1–2 munkanap. A fizetés utánvéttel történik, amikor a csomagot átveszed.",
  },
  {
    q: "Mi a nyereményjáték?",
    a: "Három nyertes, összesen 550 000 Ft. Fődíj: 400 000 Ft IBUSZ utalvány. Második díj: 100 000 Ft About You. Harmadik díj: 50 000 Ft Decathlon.",
  },
];

export function forint(value: number) {
  return `${new Intl.NumberFormat("hu-HU").format(value)}\u00a0Ft`;
}

export function emptyQty(): Record<FormulaId, number> {
  return { mentas: 0, kaves: 0, harmonia: 0, levendula: 0 };
}

export function fitQty(qty: Record<FormulaId, number>, pieces: number): Record<FormulaId, number> {
  const next = emptyQty();
  let left = pieces;
  for (const formula of formulas) {
    const take = Math.max(0, Math.min(qty[formula.id] ?? 0, left));
    next[formula.id] = take;
    left -= take;
  }
  if (left > 0) next.mentas += left;
  return next;
}

export function qtySum(qty: Record<FormulaId, number>) {
  return formulas.reduce((sum, formula) => sum + (qty[formula.id] ?? 0), 0);
}
