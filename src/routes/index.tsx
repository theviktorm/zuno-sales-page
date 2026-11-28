import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, BadgeCheck, Leaf, Menu, Minus, Plus, ShieldCheck, Truck, X } from "lucide-react";
import {
  UNIT_PRICE,
  type BundleId,
  type FormulaId,
  bundles,
  faqs,
  fitQty,
  forint,
  formulas,
  qtySum,
  reasons,
} from "@/lib/zuno";

export const Route = createFileRoute("/")({ component: Home });

type Order = {
  id: string;
  bundle: string;
  lines: { name: string; count: number }[];
  total: number;
  name: string;
  city: string;
};

function Home() {
  const [open, setOpen] = useState(false);
  const [faq, setFaq] = useState(0);
  const [bundleId, setBundleId] = useState<BundleId>("22");
  const [qty, setQty] = useState<Record<FormulaId, number>>({
    mentas: 1,
    kaves: 1,
    harmonia: 1,
    levendula: 1,
  });
  const [order, setOrder] = useState<Order | null>(null);

  const bundle = bundles.find((item) => item.id === bundleId) ?? bundles[1];
  const pieces = bundle.paid + bundle.free;
  const chosen = qtySum(qty);
  const left = pieces - chosen;
  const fullPrice = pieces * UNIT_PRICE;
  const price = bundle.paid * UNIT_PRICE;

  const lines = useMemo(
    () =>
      formulas
        .filter((formula) => qty[formula.id] > 0)
        .map((formula) => ({ name: formula.name, count: qty[formula.id] })),
    [qty],
  );

  function chooseBundle(id: BundleId) {
    const next = bundles.find((item) => item.id === id) ?? bundles[1];
    setBundleId(next.id);
    setQty((current) => fitQty(current, next.paid + next.free));
    document.getElementById("rendeles")?.scrollIntoView({ behavior: "smooth" });
  }

  function shift(id: FormulaId, delta: number) {
    setQty((current) => {
      const next = { ...current, [id]: current[id] + delta };
      if (next[id] < 0) return current;
      if (qtySum(next) > pieces) return current;
      return next;
    });
  }

  function addFormula(id: FormulaId) {
    setQty((current) => {
      if (qtySum(current) >= pieces) return current;
      return { ...current, [id]: current[id] + 1 };
    });
    document.getElementById("rendeles")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="bg-deep text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 text-center text-sm sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            <span className="font-semibold text-goldsoft">Black Friday</span>
            <span className="text-sage"> · 1+1 · 2+2 · 3+3 · a második ugyanannyi ajándék</span>
          </p>
          <a href="#nyeremeny" className="font-semibold text-goldsoft underline-offset-4 hover:underline">
            Nyereményjáték · 3 nyertes · 550 000 Ft
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-line/80 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#teteje" className="shrink-0" aria-label="Zuno, főoldal">
            <img src="/brand/logo.png" alt="Zuno" className="h-9 w-auto sm:h-11" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-forest md:flex">
            <a href="#formulak" className="hover:text-gold">
              Formulák
            </a>
            <a href="#ajanlat" className="hover:text-gold">
              Ajánlat
            </a>
            <a href="#nyeremeny" className="hover:text-gold">
              Nyeremény
            </a>
            <a href="#faq" className="hover:text-gold">
              Kérdések
            </a>
          </nav>
          <a
            href="#rendeles"
            className="hidden rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream hover:bg-deep md:inline-flex"
          >
            Megrendelem
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-forest md:hidden"
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line bg-paper px-4 py-3 md:hidden">
            {[
              ["#formulak", "Formulák"],
              ["#ajanlat", "Ajánlat"],
              ["#nyeremeny", "Nyeremény"],
              ["#faq", "Kérdések"],
              ["#rendeles", "Rendelés"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-forest"
              >
                {label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="teteje" className="pb-24 md:pb-0">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase">
              <Leaf size={14} className="text-gold" />
              Gyógynövényes aromás inhalátor
            </p>
            <h1 className="font-display text-5xl leading-none font-medium text-forest sm:text-6xl">
              Négy aroma.
              <span className="block text-gold">Egy zseb.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              A Zuno egy karcsú, gyógynövényes aromás inhalátor. Menta, ha frissességet szeretnél. Kávé, ha
              lendületet. Klasszikus gyógynövény, ha a földes karaktert. Levendula, ha lelassulnál.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#rendeles"
                className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-deep hover:bg-goldsoft"
              >
                Megrendelem az ajánlatot
              </a>
              <a
                href="#formulak"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest px-6 py-3.5 text-base font-semibold text-forest hover:bg-forest hover:text-cream"
              >
                Négy formula
                <ArrowUpRight size={18} />
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6">
              {[
                ["4", "formula"],
                ["30 nap", "garancia"],
                ["1–2 nap", "szállítás"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl text-forest">{n}</dt>
                  <dd className="text-sm text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <img
              src="/brand/hero.webp"
              alt="Nő a mólón, naplementében, nyugodt arccal"
              className="aspect-square w-full rounded-card object-cover sm:aspect-video"
            />
            <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-3 rounded-card border border-line bg-paper p-3 shadow-sm sm:left-auto sm:w-80">
              <img
                src="/brand/p4.webp"
                alt="Mentás Frissesség inhalátor és doboz"
                className="h-20 w-20 rounded-2xl bg-sage object-contain"
              />
              <div>
                <p className="text-xs font-semibold tracking-wide text-gold uppercase">Mentás Frissesség</p>
                <p className="font-display text-lg leading-tight text-forest">Black Friday 1+1</p>
                <p className="text-sm text-muted">Két aroma, {forint(UNIT_PRICE)}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-10 max-w-6xl px-4">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Leaf, "Magyar készítés", "Hazai fejlesztés és raktár."],
              [Truck, "1–2 munkanap", "Kiszállítás Magyarországon."],
              [BadgeCheck, "30 nap garancia", "Ha nem a tiéd, visszafizetjük."],
              [ShieldCheck, "Utánvét", "A futárnál fizetsz."],
            ].map(([Icon, title, body]) => (
              <li key={title as string} className="flex gap-3 rounded-card bg-paper p-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block font-semibold text-forest">{title as string}</span>
                  <span className="block text-sm text-muted">{body as string}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="formulak" className="mx-auto max-w-6xl px-4 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-gold uppercase">A négy formula</p>
            <h2 className="mt-2 font-display text-4xl text-forest sm:text-5xl">Melyik pillanathoz kéred?</h2>
            <p className="mt-3 text-lg text-muted">
              Mindegyik ugyanaz a karcsú inhalátor, más gyógynövényes aromával. A csomagban szabadon keverheted.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {formulas.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-card border border-line bg-paper">
                <div className={item.tone === "gold" ? "bg-goldsoft" : "bg-sage"}>
                  <img src={item.image} alt={`${item.name} csomagolás`} className="aspect-square w-full object-contain" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wide text-gold uppercase">{item.character}</p>
                  <h3 className="mt-1 font-display text-3xl text-forest">{item.name}</h3>
                  <p className="mt-2 text-muted">{item.line}</p>
                  <p className="mt-3 text-sm font-semibold text-forest">{item.herbs}</p>
                  <p className="mt-2 text-sm text-muted">{item.note}</p>
                  <p className="mt-3 text-sm text-muted">
                    <span className="font-semibold text-forest">Összetevők. </span>
                    {item.ingredients}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <p className="text-sm text-muted">A csomagban válogatod</p>
                    <button
                      type="button"
                      onClick={() => addFormula(item.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-cream hover:bg-deep"
                    >
                      Ezt kérem
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ajanlat" className="bg-forest text-cream">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <p className="text-sm font-semibold tracking-wide text-goldsoft uppercase">Az év ajánlata</p>
            <h2 className="mt-2 max-w-xl font-display text-4xl sm:text-5xl">A második ugyanannyi ajándék.</h2>
            <p className="mt-4 max-w-lg text-lg text-sage">
              Egy inhalátor {forint(UNIT_PRICE)}. Black Friday alatt minden megvett darabhoz kapsz még egyet, a
              formulákat te párosítod.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {bundles.map((deal) => {
                const active = deal.id === bundleId;
                const dealPieces = deal.paid + deal.free;
                return (
                  <button
                    key={deal.id}
                    type="button"
                    onClick={() => chooseBundle(deal.id)}
                    className={`rounded-card px-4 py-6 text-left ${active ? "bg-gold text-deep" : "bg-deep text-cream hover:bg-deep/80"}`}
                  >
                    <p className="font-display text-4xl">{deal.label}</p>
                    <p className={`mt-2 text-sm ${active ? "text-deep/80" : "text-sage"}`}>{deal.blurb}</p>
                    <p className="mt-4 font-semibold">{forint(deal.paid * UNIT_PRICE)}</p>
                    <p className={`text-sm line-through ${active ? "text-deep/60" : "text-sage"}`}>
                      {forint(dealPieces * UNIT_PRICE)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="miert" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-gold uppercase">Miért a Zuno</p>
            <h2 className="mt-2 font-display text-4xl text-forest sm:text-5xl">Egy aroma, amit magaddal viszel.</h2>
            <p className="mt-4 text-lg text-muted">
              Nem egy illatgyertya a lakásba, és nem egy üveg, ami az asztalon marad. Egy gyógynövényes aroma, ami
              akkor van nálad, amikor a pillanat megérkezik.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <img src="/brand/life1.jpg" alt="Friss mentalevelek közelről" className="aspect-square rounded-card object-cover" />
              <img src="/brand/life2.jpg" alt="Pörkölt kávészemek" className="mt-6 aspect-square rounded-card object-cover" />
            </div>
          </div>
          <ol className="space-y-4 lg:col-span-7">
            {reasons.map((reason, index) => (
              <li key={reason.title} className="rounded-card border border-line bg-paper p-5">
                <p className="font-display text-2xl text-gold">0{index + 1}</p>
                <h3 className="mt-1 font-display text-2xl text-forest">{reason.title}</h3>
                <p className="mt-2 text-muted">{reason.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-sage">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2 lg:items-center">
            <img
              src="/brand/life3.jpg"
              alt="Rózsaszín krizantémok"
              className="aspect-square w-full rounded-card object-cover sm:aspect-video"
            />
            <div>
              <h2 className="font-display text-4xl text-forest">Három lépés. Ennyi.</h2>
              <ol className="mt-6 space-y-5">
                {[
                  ["Kiválasztod", "A napodhoz illő formulát, vagy többet is, egy csomagban keverve."],
                  ["Beszívod az aromát", "Néhány nyugodt belégzés. Menta, kávé, gyógynövény vagy levendula."],
                  ["Viszed tovább", "Zseb, táska, éjjeliszekrény. Egy darab, semmi extra."],
                ].map(([title, body], index) => (
                  <li key={title} className="flex gap-4">
                    <span className="font-display text-3xl text-gold">0{index + 1}</span>
                    <span>
                      <span className="block font-display text-2xl text-forest">{title}</span>
                      <span className="mt-1 block text-muted">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="overflow-hidden rounded-card border border-line bg-paper">
            <div className="grid lg:grid-cols-5">
              <img
                src="/brand/scene.webp"
                alt="Szárított gyógynövények egy fa kanalon"
                className="h-64 w-full object-cover lg:col-span-2 lg:h-full"
              />
              <div className="p-6 lg:col-span-3 lg:p-8">
                <h2 className="font-display text-3xl text-forest">A rendelésedben ez van</h2>
                <ul className="mt-5 space-y-3 text-muted">
                  {[
                    "A kiválasztott formulák, a Black Friday párosban",
                    "Magyar raktár, kiszállítás 1–2 munkanap",
                    "Fizetés utánvéttel, a kézbesítéskor",
                    "30 napos pénzvisszafizetési garancia",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="nyeremeny" className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-card bg-deep px-6 py-10 text-cream sm:px-10">
            <p className="text-sm font-semibold tracking-wide text-goldsoft uppercase">Zuno nyereményjáték</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">3 nyertes. 550 000 Ft.</h2>
            <p className="mt-3 max-w-xl text-sage">Három nyertes, három különböző utalvány.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["Fődíj", "IBUSZ", "400 000 Ft"],
                ["2. díj", "About You", "100 000 Ft"],
                ["3. díj", "Decathlon", "50 000 Ft"],
              ].map(([place, brand, sum]) => (
                <li key={place} className="rounded-2xl bg-forest p-4">
                  <p className="text-sm text-goldsoft">{place}</p>
                  <p className="font-display text-2xl">{brand}</p>
                  <p className="text-sage">{sum}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="rendeles" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-gold uppercase">Rendelés</p>
            <h2 className="mt-2 font-display text-4xl text-forest sm:text-5xl">Állítsd össze a csomagot.</h2>
            <p className="mt-3 text-lg text-muted">
              Válaszd ki az ajánlatot, oszd el a darabokat a négy aroma között, és add meg, hova küldjük.
            </p>
          </div>

          {order ? (
            <div className="mt-8 rounded-card border border-line bg-paper p-6 sm:p-8">
              <p className="text-sm font-semibold tracking-wide text-gold uppercase">Rendelés megvan</p>
              <h3 className="mt-2 font-display text-4xl text-forest">{order.id}</h3>
              <p className="mt-3 max-w-xl text-muted">
                {order.name}, a {order.bundle} csomagod összeraktuk, {order.city} címre. Fizetés utánvéttel, amikor a
                csomagot átveszed. A visszaigazolás ezen az eszközön marad.
              </p>
              <ul className="mt-6 space-y-2">
                {order.lines.map((line) => (
                  <li key={line.name} className="flex justify-between gap-4 text-forest">
                    <span>{line.name}</span>
                    <span>{line.count} db</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-display text-3xl text-forest">{forint(order.total)}</p>
              <button
                type="button"
                className="mt-6 rounded-full border border-forest px-5 py-3 text-sm font-semibold text-forest hover:bg-forest hover:text-cream"
                onClick={() => setOrder(null)}
              >
                Új csomagot állítok össze
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="grid gap-3 sm:grid-cols-3">
                  {bundles.map((deal) => (
                    <button
                      key={deal.id}
                      type="button"
                      onClick={() => {
                        setBundleId(deal.id);
                        setQty((current) => fitQty(current, deal.paid + deal.free));
                      }}
                      className={`rounded-card border px-4 py-4 text-left ${
                        deal.id === bundleId ? "border-forest bg-forest text-cream" : "border-line bg-paper text-forest"
                      }`}
                    >
                      <span className="block font-display text-3xl">{deal.label}</span>
                      <span className={`mt-1 block text-sm ${deal.id === bundleId ? "text-sage" : "text-muted"}`}>
                        {forint(deal.paid * UNIT_PRICE)}
                      </span>
                    </button>
                  ))}
                </div>

                <ul className="space-y-3">
                  {formulas.map((formula) => (
                    <li key={formula.id} className="flex items-center gap-3 rounded-card border border-line bg-paper p-3">
                      <img src={formula.image} alt="" className="h-16 w-16 rounded-2xl bg-sage object-contain" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-forest">{formula.name}</p>
                        <p className="text-sm text-muted">{formula.character}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`${formula.name} csökkentése`}
                          onClick={() => shift(formula.id, -1)}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-forest"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-6 text-center font-semibold text-forest">{qty[formula.id]}</span>
                        <button
                          type="button"
                          aria-label={`${formula.name} növelése`}
                          onClick={() => shift(formula.id, 1)}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-forest"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className={`text-sm font-medium ${left === 0 ? "text-forest" : "text-gold"}`}>
                  {left === 0
                    ? `${pieces} aroma a csomagban. Így küldjük.`
                    : `Még ${left} aromát válassz a ${pieces}-ből.`}
                </p>
              </div>

              <form
                className="h-fit rounded-card border border-line bg-paper p-5 lg:col-span-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (left !== 0) return;
                  const data = new FormData(event.currentTarget);
                  setOrder({
                    id: `ZU-${Date.now().toString(36).toUpperCase()}`,
                    bundle: bundle.label,
                    lines,
                    total: price,
                    name: String(data.get("name") ?? ""),
                    city: String(data.get("city") ?? ""),
                  });
                }}
              >
                <p className="text-sm text-muted">{bundle.label} · {pieces} inhalátor</p>
                <p className="font-display text-4xl text-forest">{forint(price)}</p>
                <p className="text-sm text-muted">
                  <span className="line-through">{forint(fullPrice)}</span>
                  <span className="ml-2 font-semibold text-forest">{forint(fullPrice - price)} ajándék</span>
                </p>
                <div className="mt-4 space-y-3">
                  <Field label="Név" name="name" />
                  <Field label="E-mail" name="email" type="email" />
                  <Field label="Telefon" name="phone" type="tel" />
                  <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-2">
                      <Field label="Irányítószám" name="zip" />
                    </div>
                    <div className="col-span-3">
                      <Field label="Város" name="city" />
                    </div>
                  </div>
                  <Field label="Cím" name="address" />
                  <label className="block text-sm font-medium text-forest">
                    Megjegyzés
                    <textarea name="note" rows={3} className="mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-3" />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={left !== 0}
                  className="mt-4 w-full rounded-full bg-gold px-6 py-3.5 font-semibold text-deep hover:bg-goldsoft disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Megrendelem utánvéttel
                </button>
                <p className="mt-3 text-sm text-muted">
                  A futárnál fizetsz. Ezen az oldalon nem vonunk le összeget. Nem gyógyszer, az élmény egyéni.
                </p>
              </form>
            </div>
          )}
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 pb-8">
          <h2 className="font-display text-4xl text-forest">Gyakran kérdezik</h2>
          <div className="mt-6 divide-y divide-line rounded-card border border-line bg-paper">
            {faqs.map((item, index) => {
              const active = faq === index;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-forest"
                    aria-expanded={active}
                    onClick={() => setFaq(active ? -1 : index)}
                  >
                    {item.q}
                    <span className="text-gold">{active ? "–" : "+"}</span>
                  </button>
                  {active ? <p className="px-5 pb-4 text-muted">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-muted">Nem gyógyszer. Az élmény egyéni.</p>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <img src="/brand/logo.png" alt="" className="h-8 w-auto" />
            <p className="mt-3 max-w-sm text-sm text-muted">
              Gyógynövényes aromás inhalátor. Magyar készítés. Zuno Magyarország Kft. · 2026
            </p>
          </div>
          <p className="max-w-xs text-sm text-muted">30 napos pénzvisszafizetési garancia. Szállítás 1–2 munkanap.</p>
        </div>
      </footer>

      <a
        href="#rendeles"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-full bg-forest px-5 py-3 text-cream shadow-lg md:hidden"
      >
        <span className="text-sm">
          {bundle.label} · {forint(price)}
        </span>
        <span className="text-sm font-semibold">Megrendelem</span>
      </a>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block text-sm font-medium text-forest">
      {label}
      <input required name={name} type={type} className="mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-3" />
    </label>
  );
}
