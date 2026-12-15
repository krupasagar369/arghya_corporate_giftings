"use client";
import { useMemo, useState } from "react";
import {
  Award, CalendarIcon, Gift, Home, LayoutGrid, Leaf, MapPin, Minus, Package,
  Palette, Plus, Search, ShoppingBag, Sparkles, Star, Truck, X, CheckCircle2,
} from "lucide-react";
import { format } from "date-fns";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { minDeliveryDate } from "@/lib/delivery-date";
import { categories, hampers, heroImage, deliveryPhotos, logoWordmark, logoFull, WHATSAPP_NUMBER, BUSINESS_EMAIL } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/whatsapp-icon";


const NAV = ["All", "Corporate Gifts", "Hampers", "Festive Gifts", "Custom Gifts"];
const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export default function Index() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [enquiry, setEnquiry] = useState<Record<string, number>>({});
  const count = Object.values(enquiry).reduce((a, b) => a + b, 0);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hampers.filter(
      (h) => (filter === "All" || h.tags.includes(filter)) &&
        (!q || h.name.toLowerCase().includes(q) || h.description.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  const pick = (group: string) => {
    setFilter(group);
    document.getElementById("hampers")?.scrollIntoView({ behavior: "smooth" });
  };
  const change = (id: string, d: number) =>
    setEnquiry((e) => {
      const n = Math.max(0, (e[id] ?? 0) + d);
      const next = { ...e };
      if (n === 0) delete next[id]; else next[id] = n;
      return next;
    });

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a href="#top" aria-label="ARGHYA — home" className="shrink-0">
           <LocalImage
              src={logoWordmark}
              alt="ARGHYA"
              width={1369}
              height={257}
              className="h-10 w-auto object-contain md:h-12"
            />
          </a>
          <div className="min-w-0 flex-1 border-l border-border pl-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Delivering to</p>
            <p className="flex items-center gap-1 truncate text-sm font-semibold"><MapPin className="size-3.5 shrink-0 text-primary" />Bengaluru</p>
          </div>
          <button aria-label="Search" onClick={() => setSearchOpen((s) => !s)} className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
            <Search className="size-5" />
          </button>
          <a href="#enquiry" aria-label="Enquiry list" className="relative flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 text-sm font-semibold text-primary-foreground">
            <ShoppingBag className="size-4" /><span className="hidden sm:inline">Enquiry</span>
            {count > 0 && <span className="grid size-5 place-items-center rounded-full bg-accent text-xs text-accent-foreground">{count}</span>}
          </a>
        </div>
        {searchOpen && (
          <div className="mx-auto max-w-6xl px-4 pb-3">
            <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setFilter("All"); }}
              placeholder='Search "wellness hamper"' aria-label="Search hampers"
              onKeyDown={(e) => e.key === "Enter" && document.getElementById("hampers")?.scrollIntoView({ behavior: "smooth" })}
              className="h-11 w-full rounded-xl border border-input bg-card px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
          </div>
        )}
        <nav className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3">
          {NAV.slice(1).map((n) => (
            <button key={n} onClick={() => pick(n)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${filter === n ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`}>
              {n}
            </button>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4">
        {/* Hero */}
        <section className="mt-4 overflow-hidden rounded-3xl bg-hero text-primary-foreground shadow-card md:grid md:grid-cols-2">
          <div className="animate-fade-up p-6 md:p-10 md:self-center">
            <span className="inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground"><Sparkles className="size-3" />Corporate Gifting</span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">Make Every Gift a Brand Experience</h1>
            <p className="mt-3 text-sm opacity-85 md:text-base">Premium Corporate Gift Hampers, Curated for Your Business.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#hampers" className="rounded-xl bg-gold px-5 py-3 text-sm font-bold text-accent-foreground">Explore Hampers</a>
              <a href="#enquiry" className="rounded-xl border border-primary-foreground/40 px-5 py-3 text-sm font-bold">Get a Bulk Quote</a>
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide opacity-80">Bulk Orders | Custom Branding | Pan-India Delivery</p>
          </div>
          <LocalImage src={heroImage} alt="Open luxury corporate gift hamper with chocolates, dry fruits and branded packaging" fetchPriority="high" width={1672} height={941} className="aspect-[16/10] h-full w-full object-cover md:aspect-auto" />
        </section>

        {/* Categories */}
        <section id="categories" className="mt-8 scroll-mt-36">
          <SectionTitle title="Shop by category" />
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-8 md:px-0">
            {categories.map((c) => (
              <button key={c.id} onClick={() => pick(c.group)} className="group w-20 shrink-0 text-center md:w-auto">
                <div className="aspect-square overflow-hidden rounded-2xl bg-cream">
                  <LocalImage src={c.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <p className="mt-1.5 text-[11px] font-semibold leading-tight">{c.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Hampers */}
        <section id="hampers" className="mt-10 scroll-mt-36">
          <SectionTitle title={filter === "All" ? "Featured hampers" : filter} action={filter !== "All" || query ? (
            <button onClick={() => { setFilter("All"); setQuery(""); }} className="text-xs font-semibold text-primary">Show all</button>) : undefined} />
          {shown.length === 0 ? (
            <p className="rounded-2xl bg-card p-6 text-center text-sm text-muted-foreground">No hampers match. Tell us what you need in the enquiry form below.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {shown.map((h) => {
                const qty = enquiry[h.id] ?? 0;
                return (
                  <article key={h.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                    <div className="relative aspect-square bg-cream">
                      <LocalImage src={h.image} alt={h.name} loading="lazy" className="size-full object-cover" />
                      {h.badge && <span className="absolute left-2 top-2 rounded-md bg-success px-2 py-0.5 text-[10px] font-bold text-success-foreground">{h.badge}</span>}
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <h3 className="text-sm font-bold leading-snug">{h.name}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{h.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1 text-[10px] font-semibold">
                        <span className="rounded bg-secondary px-1.5 py-0.5 text-secondary-foreground">MOQ 25 pcs</span>
                        <span className="rounded bg-secondary px-1.5 py-0.5 text-success">Customisable</span>
                      </div>
                      <div className="mt-auto pt-3">
                        <p className="text-sm font-bold">{h.price}<span className="text-[10px] font-medium text-muted-foreground"> /pc</span></p>
                        {qty === 0 ? (
                          <button onClick={() => change(h.id, 1)} className="mt-2 w-full rounded-lg border-2 border-success py-1.5 text-xs font-bold text-success transition-colors hover:bg-success hover:text-success-foreground">
                            Add to Enquiry
                          </button>
                        ) : (
                          <div className="mt-2 flex items-center justify-between rounded-lg bg-success py-1 text-success-foreground">
                            <button aria-label={`Remove ${h.name}`} onClick={() => change(h.id, -1)} className="px-3"><Minus className="size-4" /></button>
                            <span className="text-xs font-bold">Added{qty > 1 ? ` ×${qty}` : ""}</span>
                            <button aria-label={`Add another ${h.name}`} onClick={() => change(h.id, 1)} className="px-3"><Plus className="size-4" /></button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <EnquiryForm enquiry={enquiry} onRemove={(id) => change(id, -(enquiry[id] ?? 0))} />

        {/* Why */}
        <section className="mt-10">
          <SectionTitle title="Why choose ARGHYA" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { i: Gift, t: "Premium Curated Products", d: "Hand-picked, quality-checked." },
              { i: Palette, t: "Custom Logo Branding", d: "Your logo on box & products." },
              { i: Leaf, t: "Sustainable Packaging", d: "Recyclable, plastic-light." },
              { i: Truck, t: "Pan-India Delivery", d: "Door-to-door, on time." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-card p-4 shadow-card">
                <div className="grid size-10 place-items-center rounded-xl bg-gold text-accent-foreground"><Icon className="size-5" /></div>
                <p className="mt-3 text-sm font-bold leading-snug">{t}</p>
                <p className="mt-1 text-xs text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-10">
          <SectionTitle title="How it works" />
          <ol className="grid gap-3 md:grid-cols-4">
            {["Choose Your Hamper", "Share Your Requirements", "Approve Custom Design", "We Deliver to Your Team"].map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 md:flex-col md:items-start">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display text-base font-bold text-primary-foreground">{i + 1}</span>
                <span className="text-sm font-semibold">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Trust */}
        <section className="mt-10">
          <SectionTitle title="Client stories — sample content" />
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
            {["NOVATECH", "Finlytic", "GREENBAY", "Orbit Labs", "Medisure", "Kraftwell"].map((l) => (
              <span key={l} className="shrink-0 rounded-xl border border-border bg-card px-4 py-2.5 font-display text-sm font-bold text-muted-foreground">{l}</span>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { q: "350 Diwali hampers, all branded and delivered across 6 cities on time.", n: "Priya S.", r: "HR Lead, NovaTech" },
              { q: "The welcome kits made our new joiners feel special from day one.", n: "Rahul M.", r: "People Ops, Orbit Labs" },
              { q: "Beautiful packaging and the logo printing was spot on.", n: "Ananya K.", r: "Marketing, Finlytic" },
            ].map((t) => (
              <figure key={t.n} className="rounded-2xl bg-card p-4 shadow-card">
                <div className="flex gap-0.5 text-accent">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-3.5 fill-current" />)}</div>
                <blockquote className="mt-2 text-sm">“{t.q}”</blockquote>
                <figcaption className="mt-3 text-xs"><span className="font-bold">{t.n}</span> <span className="text-muted-foreground">· {t.r}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {deliveryPhotos.map((p, i) => <LocalImage key={i} src={p} alt="Bulk order ready for dispatch" loading="lazy" className="aspect-square rounded-2xl object-cover" />)}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[{ i: Package, t: "50,000+ (sample)", d: "Gifts delivered" }, { i: Award, t: "3-step", d: "Quality check" }, { i: Leaf, t: "80% (sample)", d: "Recyclable packs" }].map(({ i: Icon, t, d }) => (
              <div key={d} className="rounded-2xl bg-secondary p-3"><Icon className="mx-auto size-5 text-primary" /><p className="mt-1 text-sm font-bold">{t}</p><p className="text-[11px] text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10">
          <SectionTitle title="FAQs" />
          <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-4">
            {[
              ["What is the minimum order quantity?", "Our MOQ is 25 pieces per hamper. Smaller trial orders can be discussed."],
              ["Can we customise the packaging?", "Yes — box colours, ribbons, inserts and greeting cards can all be customised."],
              ["Can we add our company logo?", "Absolutely. We print or emboss your logo on boxes, cards and most products."],
              ["Do you deliver across India?", "Yes, we deliver pan-India, including individual doorstep delivery to employees."],
              ["Can we request samples?", "Yes, sample hampers are available before you confirm a bulk order."],
              ["Do you provide GST invoices?", "Yes, every order comes with a proper GST invoice."],
            ].map(([q = "", a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-sm font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <footer className="mt-10 border-t border-border py-6 text-center text-xs text-muted-foreground">
          <LocalImage src={logoFull} alt="ARGHYA — Honoring Every Relationship" width={1904} height={1904} className="mx-auto h-28 w-auto" />
          <p className="mt-2">Premium corporate gifting · Bengaluru, India</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href={`mailto:${BUSINESS_EMAIL}`} className="break-all hover:underline">{BUSINESS_EMAIL}</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp: +91 97394 66559</a>
          </div>
        </footer>
      </main>

      {/* WhatsApp floating */}
      <a href={waLink("Hi ARGHYA, I'd like to know more about corporate gift hampers.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-4 z-40 grid size-14 place-items-center rounded-full bg-success text-success-foreground shadow-card md:bottom-6">
        <WhatsAppIcon className="size-7" />
      </a>

      {/* Bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur-md md:hidden" aria-label="Bottom navigation">
        <div className="grid grid-cols-5">
          {[
            { i: Home, l: "Home", h: "#top" },
            { i: LayoutGrid, l: "Categories", h: "#categories" },
            { i: Gift, l: "Hampers", h: "#hampers" },
            { i: ShoppingBag, l: "Enquiry", h: "#enquiry" },
          ].map(({ i: Icon, l, h }) => (
            <a key={l} href={h} className="relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-muted-foreground">
              <Icon className="size-5" />{l}
              {l === "Enquiry" && count > 0 && <span className="absolute right-[22%] top-1 grid size-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">{count}</span>}
            </a>
          ))}
          <a href={waLink("Hi ARGHYA, I'd like a bulk quote.")} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-success">
            <WhatsAppIcon className="size-5" />WhatsApp
          </a>
        </div>
      </nav>
    </div>
  );
}

function SectionTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-2">
      <h2 className="font-display text-xl font-bold md:text-2xl">{title}</h2>
      {action}
    </div>
  );
}

const field = "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function EnquiryForm({ enquiry, onRemove }: { enquiry: Record<string, number>; onRemove: (id: string) => void }) {
  const [sent, setSent] = useState(false);
  const items = hampers.filter((h) => enquiry[h.id]);

  const [date, setDate] = useState<Date>();
  const min = useMemo(() => minDeliveryDate(), []);


  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  
  
const submit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!date) {
    setError("Please pick a required delivery date.");
    return;
  }

  const f = new FormData(e.currentTarget);
  const get = (k: string) => String(f.get(k) ?? "").trim();

  setError("");

  const message = [
    "*NEW CORPORATE GIFTING ENQUIRY*",
    "*ARGHYA – Honoring Every Relationship*",
    "",
    "*Customer Details*",
    `Name: ${get("name")}`,
    `Phone: ${get("phone")}`,
    "",
    "*Order Requirements*",
    `Number of Gifts: ${get("qty")}`,
    `Budget Per Gift: ${get("budget")}`,
    `Occasion: ${get("occasion")}`,
    `Delivery City: ${get("city")}`,
    `Required Delivery Date: ${format(date, "dd MMM yyyy")}`,
    "",
    "*Selected Products*",
    ...(items.length > 0
      ? items.map((h) => `- ${h.name} × ${enquiry[h.id]}`)
      : ["Custom gifting requirement"]),
    "",
    "Please share a quotation for the above requirements.",
    "",
    "Enquiry from arghya.co",
  ].join("\n");

  window.open(waLink(message), "_blank", "noopener,noreferrer");
setSent(true);
};


  return (
    <section id="enquiry" className="mt-10 scroll-mt-36 overflow-hidden rounded-3xl border border-border bg-cream p-5 md:p-8">
      <h2 className="font-display text-2xl font-bold">Planning Gifts for Your Team?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
  Fill in your gifting requirements and send your
  enquiry directly to our team via WhatsApp.
</p>
      {items.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((h) => (
            <span key={h.id} className="flex items-center gap-1 rounded-full bg-card py-1 pl-3 pr-1 text-xs font-semibold">
              {h.name}
              <button type="button" aria-label={`Remove ${h.name}`} onClick={() => onRemove(h.id)} className="grid size-5 place-items-center rounded-full bg-secondary"><X className="size-3" /></button>
            </span>
          ))}
        </div>
      )}
      {sent ? (
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-card p-4 text-sm">
          <CheckCircle2 className="size-6 shrink-0 text-success" />
          <span>
            Please click Send in WhatsApp to complete your enquiry.
          </span>
          <button onClick={() => setSent(false)} className="ml-auto shrink-0 text-xs font-semibold text-primary">New</button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
          <label className="text-xs font-semibold">Number of Gifts<input name="qty" type="number" min={25} required placeholder="e.g. 100" className={`${field} mt-1`} /></label>
          <label className="text-xs font-semibold">Budget Per Gift
            <select name="budget" required defaultValue="" className={`${field} mt-1`}>
              <option value="" disabled>Select</option><option>Under ₹1,000</option><option>₹1,000 – ₹2,500</option><option>₹2,500 – ₹5,000</option><option>₹5,000+</option>
            </select>
          </label>
          <label className="text-xs font-semibold">Occasion
            <select name="occasion" required defaultValue="" className={`${field} mt-1`}>
              <option value="" disabled>Select</option><option>Diwali / Festive</option><option>Employee Onboarding</option><option>Client Appreciation</option><option>Awards & Recognition</option><option>New Year</option><option>Other</option>
            </select>
          </label>
          <label className="text-xs font-semibold">Delivery City<input name="city" required defaultValue="Bengaluru" className={`${field} mt-1`} /></label>
          <div className="col-span-2 text-xs font-semibold md:col-span-1">
            <span className="block">Required Delivery Date</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="outline"
                  className={cn("mt-1 h-11 w-full justify-start rounded-xl border-input bg-background px-3 text-sm font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="size-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus
                  startMonth={min} disabled={[{ before: min }]}
                  className={cn("p-3 pointer-events-auto")} />
              </PopoverContent>
            </Popover>
            <p className="mt-1 text-[11px] font-medium text-muted-foreground">Today or any later date</p>
          </div>
          <label className="text-xs font-semibold">Name<input name="name" required autoComplete="name" className={`${field} mt-1`} /></label>
          <label className="text-xs font-semibold">Phone Number<input name="phone" type="tel" required pattern="[0-9+ ]{10,14}" autoComplete="tel" className={`${field} mt-1`} /></label>
          <button
              type="submit"
              className="col-span-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-success text-sm font-bold text-success-foreground transition-colors hover:opacity-90 md:col-span-1 md:self-end"
            >
              <WhatsAppIcon className="size-5" />
              Send Enquiry via WhatsApp
            </button>
          {error && <p role="alert" className="col-span-2 text-xs font-semibold text-destructive md:col-span-3">{error}</p>}
        </form>
      )}
    </section>
  );
}

function LocalImage({src, alt, className, ...props}: React.ImgHTMLAttributes<HTMLImageElement>) {
 const [failed,setFailed] = useState(false);
 return failed ? <span role="img" aria-label={alt || "Image placeholder"} className={`inline-flex items-center justify-center bg-cream text-muted-foreground text-xs ${className ?? ""}`}><Gift className="size-6" /></span> : <img {...props} src={src} alt={alt ?? ""} className={className} onError={() => setFailed(true)} />;
}
