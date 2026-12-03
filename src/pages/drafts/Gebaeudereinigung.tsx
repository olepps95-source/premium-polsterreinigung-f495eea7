// DRAFT – preview-only route. Real webhook submission; conversions blocked in Preview.
import { buildGebaeudePayload, GEBAEUDE_WEBHOOK_URL } from "@/lib/gebaeudeInquiryPayload";
import { prepareGebaeudeInquiryTracking } from "@/lib/gebaeudeInquiryTracking";
import { gebaeudeSeo, gebaeudeStructuredData } from "@/lib/gebaeudeSeo";
import { GEBAEUDE_LAUNCHED } from "@/lib/draftAccess";
import { Fragment, useEffect, useRef, useState, FormEvent, type CSSProperties } from "react";
import { Helmet } from "react-helmet-async";
import {
  Home, Building2, MessageCircle, CalendarDays, ShieldCheck, ArrowRight, Sparkles, Check, Plus, Minus, Calendar, FileText,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useIsMobile } from "@/hooks/use-mobile";
import { GebaeudeGallery } from "@/components/GebaeudeGallery";
import { GebaeudeReviews } from "@/components/GebaeudeReviews";
import { EinsatzgebietSachsen } from "@/components/EinsatzgebietSachsen";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import heroImg from "@/assets/gebaeudereinigung/hero_reinwerk_team.jpg.asset.json";
import heroImgMobile from "@/assets/gebaeudereinigung/hero_reinwerk_team_mobile.jpg.asset.json";
import logo from "@/assets/reinwerk-logo.png";
import galleryWohnungChemnitz from "@/assets/gebaeudereinigung/wohnungsreinigung_chemnitz.jpg.asset.json";
import galleryWohnungDresden from "@/assets/gebaeudereinigung/wohnungsreinigung_dresden.jpg.asset.json";
import galleryWohnungLeipzig from "@/assets/gebaeudereinigung/wohnungsreinigung_leipzig.jpg.asset.json";
import galleryGrundDresden from "@/assets/gebaeudereinigung/grundreinigung_dresden.jpg.asset.json";
import galleryGrundChemnitz from "@/assets/gebaeudereinigung/grundreinigung_chemnitz.jpg.asset.json";
import galleryGebaeudeDresden from "@/assets/gebaeudereinigung/gebaeudereinigung_dresden.jpg.asset.json";
import { gebaeudeServices, gebaeudeServiceDetails, gebaeudeFormServices, gebaeudeFaqs, isValidPhoneOrEmail, type GebaeudeServiceId } from "@/lib/gebaeudereinigung";
import "./gebaeudereinigung-cards.css";

// Same direct WhatsApp link as the homepage; no tracking on this draft.
const WHATSAPP_URL = "https://wa.me/491636986317";

const benefits = [
  { icon: Home, label: "Privathaushalte" },
  { icon: Building2, label: "Büros & Gewerbe" },
  { icon: CalendarDays, label: "Flexible Termine" },
  { icon: ShieldCheck, label: "Gründlich & schonend" },
];

const steps = [
  { icon: FileText, title: "Anfrage senden", text: "Teilen Sie uns mit, welche Reinigung Sie benötigen." },
  { icon: CalendarDays, title: "Termin vereinbaren", text: "Wir besprechen den Leistungsumfang und vereinbaren einen passenden Termin." },
  { icon: Sparkles, title: "Sauberkeit genießen", text: "Wir kümmern uns um die vereinbarte Reinigung Ihrer Räumlichkeiten." },
];

const reasons = [
  "Erfahrenes und zuverlässiges Team",
  "Reinigung für Privat- und Gewerbekunden",
  "Individuell abgestimmte Reinigungsleistungen",
  "Flexible Termine nach Verfügbarkeit",
  "Transparente und faire Preise",
  "Regional in Chemnitz und Umgebung",
];

// Gallery: five independently replaceable photos in the full-bleed carousel.
const gallery = [
  { src: galleryGebaeudeDresden.url, alt: "Vorher-Nachher: Küchenboden vor und nach der Grundreinigung in Dresden" },
  { src: galleryWohnungDresden.url, alt: "Vorher-Nachher: Dachfenster vor und nach der Reinigung in Dresden" },
  { src: galleryWohnungLeipzig.url, alt: "Vorher-Nachher: Polstersessel vor und nach der Reinigung in Leipzig" },
  { src: galleryGrundDresden.url, alt: "Vorher-Nachher: Badezimmerfliesen vor und nach der Grundreinigung in Dresden" },
  { src: galleryGrundChemnitz.url, alt: "Vorher-Nachher: Heizkörper vor und nach der Grundreinigung in Chemnitz" },
  { src: galleryWohnungChemnitz.url, alt: "Vorher-Nachher: Hochflorteppich im Wohnzimmer vor und nach der Reinigung in Chemnitz" },
];

const selectCls = "flex h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelCls = "grid gap-1.5 text-sm font-medium text-[hsl(var(--gb-navy))]";

export default function Gebaeudereinigung() {
  useEffect(() => {
    // Helmet cannot deduplicate unmanaged index.html fallback tags. Suppress
    // only this route's overridden fallbacks, restoring the same nodes on exit.
    const selectors = [
      'meta[name="description"]', 'meta[property="og:title"]',
      'meta[property="og:description"]', 'meta[property="og:url"]',
      'meta[property="og:type"]', 'meta[name="twitter:title"]',
      'meta[name="twitter:description"]',
    ];
    const fallbacks = selectors.flatMap((selector) =>
      Array.from(document.head.querySelectorAll(`${selector}:not([data-rh="true"])`)),
    );
    fallbacks.forEach((node) => node.remove());
    return () => { fallbacks.forEach((node) => document.head.appendChild(node)); };
  }, []);

  const [customerType, setCustomerType] = useState<"privat" | "gewerbe">("privat");
  const [service, setService] = useState("");
  const [selectedService, setSelectedService] = useState<GebaeudeServiceId>("wohnung-haus");
  // Mobile only: cards toggle their details panel. Desktop always keeps one panel open.
  const [openOnMobile, setOpenOnMobile] = useState(true);
  const [contactError, setContactError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submissionInFlight = useRef(false);

  const isMobile = useIsMobile();

  const selectedDetail = gebaeudeServiceDetails.find((detail) => detail.id === selectedService) ?? gebaeudeServiceDetails[0];

  const onServiceCardClick = (id: GebaeudeServiceId) => {
    if (isMobile && id === selectedService) {
      setOpenOnMobile((open) => !open);
      return;
    }
    setSelectedService(id);
    setOpenOnMobile(true);
  };

  const goToForm = (serviceTitle?: string, type?: "privat" | "gewerbe") => {
    if (serviceTitle) setService(serviceTitle);
    if (type) setCustomerType(type);
    setTimeout(() => document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submissionInFlight.current) return;
    const form = e.currentTarget;
    const contact = String(new FormData(form).get("telefon") ?? "");
    if (!isValidPhoneOrEmail(contact)) {
      setContactError("Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse an.");
      form.querySelector<HTMLInputElement>('[name="telefon"]')?.focus();
      return;
    }
    setContactError("");
    // Production-ready success tracking; Preview never sends these conversion events.
    const payload = buildGebaeudePayload(new FormData(form));
    const completeTracking = prepareGebaeudeInquiryTracking();
    submissionInFlight.current = true;
    setSubmitting(true);
    try {
      const res = await fetch(GEBAEUDE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      completeTracking(true);
      toast.success("Vielen Dank! Ihre Anfrage wurde erfolgreich gesendet.");
      form.reset();
      setService("");
    } catch {
      completeTracking(false);
      toast.error("Fehler beim Senden. Bitte versuchen Sie es erneut.");
    } finally {
      submissionInFlight.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background" style={{ ["--gb-navy" as string]: "214 69% 14%", ["--gb-text" as string]: "215 19% 30%" } as CSSProperties}>
      <Helmet>
        <title>{gebaeudeSeo.title}</title>
        <meta name="description" content={gebaeudeSeo.description} />
        <meta name="robots" content={gebaeudeSeo.robots} />
        <link rel="canonical" href={gebaeudeSeo.canonical} />
        <meta property="og:title" content={gebaeudeSeo.title} />
        <meta property="og:description" content={gebaeudeSeo.description} />
        <meta property="og:url" content={gebaeudeSeo.canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={gebaeudeSeo.title} />
        <meta name="twitter:description" content={gebaeudeSeo.description} />
        <script type="application/ld+json">{JSON.stringify(gebaeudeStructuredData)}</script>
      </Helmet>
      <Header />

      <main>
        {/* Hero – mirrors homepage hero (full-screen photo, dark gradient, transparent header) */}
        <section className="relative w-full min-h-[100svh] md:min-h-screen overflow-hidden flex flex-col pt-16 md:pt-32">
          <img src={heroImgMobile.url} alt="ReinWerk-Reinigungsteam in Uniform reinigt ein helles Wohnzimmer: eine Mitarbeiterin wischt einen Couchtisch, im Hintergrund saugt ein Kollege den Teppich und eine Mitarbeiterin reinigt die Glasfront" className="absolute inset-0 h-full w-full object-cover object-center md:hidden" {...{ fetchpriority: "high" }} />
          <img src={heroImg.url} alt="ReinWerk-Reinigungsteam in Uniform reinigt ein helles Wohnzimmer: eine Mitarbeiterin wischt einen Glastisch, ein Kollege saugt den Teppich, eine Mitarbeiterin reinigt die Glasfront" className="absolute inset-0 hidden h-full w-full object-cover object-center md:block" {...{ fetchpriority: "high" }} />
          <div className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg, rgba(8,18,28,0.82) 0%, rgba(8,18,28,0.68) 28%, rgba(8,18,28,0.30) 48%, rgba(8,18,28,0.00) 65%)" }} aria-hidden />
          <div className="absolute inset-0 md:hidden" style={{ background: "linear-gradient(180deg, rgba(8,18,28,0.35) 0%, rgba(8,18,28,0.05) 15%, rgba(8,18,28,0.00) 30%, rgba(8,18,28,0.30) 48%, rgba(8,18,28,0.75) 64%, rgba(8,18,28,0.92) 80%, rgba(8,18,28,0.96) 100%)" }} aria-hidden />
          {/* Mobile-only contrast band behind headline, description, benefits and CTAs – top of the photo stays bright */}
          <div className="absolute inset-0 md:hidden" style={{ background: "linear-gradient(180deg, rgba(8,18,28,0) 28%, rgba(8,18,28,0.55) 44%, rgba(8,18,28,0.50) 56%, rgba(8,18,28,0.30) 70%, rgba(8,18,28,0.12) 85%, rgba(8,18,28,0.05) 100%)" }} aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-48 hidden md:block bg-gradient-to-t from-[rgba(8,18,28,0.8)] to-transparent" aria-hidden />

          {!GEBAEUDE_LAUNCHED && (
          <div className="container mx-auto relative z-10 px-4 pt-3 md:hidden">
            <p className="block w-full rounded-3xl border border-white/10 bg-white/15 backdrop-blur-sm px-3 py-2 text-[13px] leading-snug font-medium text-white">Entwurf – nur in der Vorschau sichtbar · Testanfragen werden echt versendet</p>
          </div>
          )}
          <div className="container mx-auto relative z-10 flex flex-col justify-end px-4 flex-1">
            <div className="max-w-xl md:max-w-[680px] w-full pt-10 md:pt-16">
              {!GEBAEUDE_LAUNCHED && <p className="hidden md:inline-block mb-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">Entwurf – nur in der Vorschau sichtbar · Testanfragen werden echt versendet</p>}
              <h1 className="text-[25px] md:text-5xl font-extrabold tracking-tight leading-[1.1] md:leading-[1.15] text-left mb-1 md:mb-9">
                <span className="text-white block">Wohnungs- &amp; Hausreinigung</span>{" "}
                <span className="text-primary block">in Chemnitz und Umgebung</span>
              </h1>
              <p className="text-[15px] md:text-[23px] text-white md:leading-[1.45] leading-snug mb-0 md:mb-9 max-w-md md:max-w-[620px] text-left font-bold">
                Professionelle Wohnungs- und Hausreinigung in Chemnitz und Umgebung. Einmalig, regelmäßig oder als gründliche Grundreinigung.
              </p>
              <div className="hidden md:flex flex-row gap-5 mb-6 md:mb-[30px]">
                <Button size="lg" onClick={() => goToForm()} className="font-semibold h-11 md:h-14 px-10">Kostenloses Angebot erhalten</Button>
                <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl shadow-lg font-semibold h-11 md:h-14 px-10" asChild>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5" />WhatsApp schreiben</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Benefits over the photo */}
          <ul className="container mx-auto relative z-10 px-4 md:mt-0 grid grid-cols-2 md:grid-cols-4 md:pb-10">
            {benefits.map(({ icon: Icon, label }, i) => (
              <li key={label} className={`flex items-center gap-2 md:gap-3 py-3 md:py-0 md:px-4 text-sm md:text-lg font-bold text-white ${i % 2 === 1 ? "pl-3 border-l border-white/20" : ""} ${i >= 2 ? "border-t border-white/20 md:border-t-0" : ""} ${i > 0 ? "md:border-l md:pl-4" : "md:pl-0"} ${i === 2 ? "md:border-white/20" : ""}`}>
                <span className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/60 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
                </span>
                <span className="leading-tight">{label}</span>
              </li>
            ))}
          </ul>
          <div className="container mx-auto relative z-10 px-4 pt-2 pb-6 md:hidden flex flex-col gap-3">
            <Button size="lg" onClick={() => goToForm()} className="w-full min-h-[4rem] h-auto py-3.5 px-4 font-semibold justify-start gap-4 rounded-xl">
              <FileText className="w-6 h-6 text-white shrink-0" />
              <div className="flex flex-col items-start text-left">
                <span className="text-white font-bold text-base leading-tight">Kostenloses Angebot erhalten</span>
                <span className="text-white/80 text-xs leading-tight">Unverbindlich anfragen</span>
              </div>
            </Button>
            <Button size="lg" className="w-full min-h-[4rem] h-auto py-3.5 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white justify-start gap-4 rounded-xl shadow-lg font-semibold" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6 text-white shrink-0" />
                <div className="flex flex-col items-start text-left">
                  <span className="text-white font-bold text-base leading-tight">WhatsApp schreiben</span>
                  <span className="text-white/80 text-xs leading-tight">Direkt &amp; unkompliziert</span>
                </div>
              </a>
            </Button>
          </div>
        </section>

        {/* Mobile only: Google reviews directly below the hero (desktop keeps them next to "Warum ReinWerk?") */}
        {isMobile && (
          <section className="container mx-auto px-4 py-6">
            <GebaeudeReviews />
          </section>
        )}

        {/* Selectable services with one responsive detail panel */}
        <section className="gebaeude-services-section pt-6 pb-8 md:pt-10 md:pb-12">
          <div className="container mx-auto px-4 max-w-[1440px]">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] text-center mb-5 md:mb-10">Unsere Reinigungsleistungen</h2>
            <div className="grid md:grid-cols-4 gap-3 md:gap-3">
              {gebaeudeServices.map((s) => {
                const isSelected = selectedService === s.id;
                const panelOpen = isSelected && (!isMobile || openOnMobile);
                return (
                  <Fragment key={s.id}>
                    <Button
                      variant="ghost"
                      type="button"
                      aria-controls="reinigungsleistung-details"
                      aria-expanded={panelOpen}
                      aria-pressed={panelOpen}
                      onClick={() => onServiceCardClick(s.id)}
                      className={`gebaeude-service-card relative w-full h-[180px] md:row-start-1 block p-0 text-left whitespace-normal bg-transparent hover:bg-transparent rounded-[22px] overflow-hidden shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98] ${
                        panelOpen
                          ? "is-active z-10 ring-2 ring-primary md:scale-[1.03] shadow-[0_18px_38px_-14px_rgba(15,42,74,0.55)]"
                          : ""
                      }`}
                    >
                      <img src={s.image} alt={s.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[80%_25%]" />
                      <div className="gebaeude-service-card-overlay absolute inset-0" aria-hidden="true" />
                      <div lang="de" className="gebaeude-service-card-copy absolute top-0 left-0 right-[25%] pl-[18px] pr-[12px] pt-[12px]">
                        <h3 className={`tracking-normal leading-tight ${panelOpen ? "text-[22px] font-extrabold text-primary-foreground" : "text-[20px] font-bold text-primary-foreground/90"}`}>{s.title}</h3>
                        <p className={`text-[13px] mt-[7px] leading-snug ${panelOpen ? "font-medium text-primary-foreground/95" : "font-normal text-primary-foreground/85"}`}>{s.description}</p>
                      </div>
                      <div className="absolute bottom-0 left-0 bg-primary text-primary-foreground font-bold text-[15px] px-[14px] py-[7px] rounded-tr-[16px] whitespace-nowrap">
                        Details ansehen →
                      </div>
                    </Button>

                    {panelOpen && (
                      <div id="reinigungsleistung-details" className="md:col-span-4 md:row-start-2 mx-auto w-full max-w-[1120px] mt-3 md:mt-5">
                        <div className="bg-background rounded-2xl p-5 md:p-8 shadow-soft">
                          <div className="grid gap-5 md:grid-cols-[1.35fr_1fr] md:gap-10 items-start">
                            <div className="order-1 md:col-start-1 md:row-start-1">
                              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] mb-2">{selectedDetail.title}</h3>

                              {selectedDetail.intro && <p className="text-base font-semibold text-[hsl(var(--gb-navy))] mb-4">{selectedDetail.intro}</p>}

                              {selectedDetail.typicalServices && (
                                <>
                                  <h4 className="font-bold text-[hsl(var(--gb-navy))] mb-3">Typische Leistungen:</h4>
                                  <ul className="space-y-2.5">
                                    {selectedDetail.typicalServices.map((item) => (
                                      <li key={item} className="flex items-start gap-2.5 text-sm md:text-base text-[hsl(var(--gb-text))] leading-relaxed">
                                        <Check className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </>
                              )}

                            </div>

                            <aside className="order-2 flex flex-col items-start border-t border-border/70 pt-5 md:col-start-2 md:row-start-1 md:row-span-2 md:border-t-0 md:border-l md:border-border/70 md:pt-0 md:pl-8">
                              <h4 className="text-xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] mb-2">{selectedDetail.quote.title}</h4>
                              <p className="text-sm md:text-base text-[hsl(var(--gb-text))] leading-relaxed mb-5">{selectedDetail.quote.text}</p>
                              <Button
                                className="w-full sm:w-auto rounded-xl font-semibold"
                                onClick={() => goToForm(
                                  selectedDetail.title,
                                  selectedDetail.id === "buero-gewerbe" ? "gewerbe" : "privat",
                                )}
                              >
                                Preis anfragen <ArrowRight className="ml-1 h-4 w-4" />
                              </Button>
                              {selectedDetail.quote.hint && <p className="text-xs md:text-sm text-[hsl(var(--gb-text))] leading-relaxed mt-3">{selectedDetail.quote.hint}</p>}
                            </aside>

                            <div className="order-3 mt-5 space-y-3 md:col-start-1 md:row-start-2 md:mt-6">
                              {selectedDetail.separateAgreement && <p className="text-sm text-[hsl(var(--gb-text))] leading-relaxed">{selectedDetail.separateAgreement}</p>}
                              <p className="text-sm font-medium text-[hsl(var(--gb-navy))]">{selectedDetail.closingNote ?? "Den genauen Umfang halten wir im Angebot fest."}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery – heading in the content container, photo row full-bleed */}
        <section className="pb-8 md:pb-16">
          <div className="container mx-auto px-4">
            <h2 className="text-xl md:text-3xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] mb-4 md:mb-8">Einblicke in unsere Arbeit</h2>
          </div>
          <GebaeudeGallery images={gallery} />
        </section>

        {/* Steps */}
        <section className="container mx-auto px-3 md:px-4 pt-3 pb-8 md:pt-6 md:pb-16">
          <div className="bg-accent rounded-2xl p-4 py-6 md:p-10">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] text-center mb-5 md:mb-8">So einfach funktioniert's</h2>
            <ol className="grid grid-cols-3 gap-2 md:gap-4">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="relative flex flex-col items-center text-center">
                  <div className="relative mb-3">
                    <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-background flex items-center justify-center shadow-[var(--shadow-soft)]">
                      <Icon className="h-7 w-7 text-primary" strokeWidth={1.6} />
                    </div>
                    <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  </div>
                  {i < steps.length - 1 && <ArrowRight className="absolute top-5 md:top-6 -right-3 md:-right-4 h-5 w-5 md:h-6 md:w-6 text-primary/60" />}
                  <h3 className="text-sm md:text-base font-bold text-[hsl(var(--gb-navy))] leading-tight mb-1">{title}</h3>
                  <p className="hidden md:block text-sm text-muted-foreground max-w-xs">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why + reviews */}
        <section className="container mx-auto px-4 pb-8 md:pb-16 max-w-5xl grid grid-cols-1 md:grid-cols-[1fr_340px] gap-6 md:gap-10 items-center">
          <div>
            <h2 className="text-xl md:text-3xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] mb-3 md:mb-5">Warum ReinWerk?</h2>
            <ul className="space-y-1.5 md:space-y-3">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-2 md:gap-3 text-[13px] md:text-base text-[hsl(var(--gb-text))]">
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-primary flex items-center justify-center shrink-0"><Check className="h-3 w-3 text-primary-foreground" /></span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          {!isMobile && <GebaeudeReviews />}
        </section>

        {/* Shared form */}
        <section id="anfrage" className="bg-accent py-12 md:py-16 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[hsl(var(--gb-navy))] text-center mb-2">Unverbindliche Anfrage</h2>
            {GEBAEUDE_LAUNCHED ? <div className="mb-6" /> : <p className="text-center text-xs text-muted-foreground mb-6">Vorschau: Anfragen werden echt an ReinWerk versendet.</p>}
            <form onSubmit={onSubmit} className="bg-background rounded-2xl p-5 md:p-8 shadow-[var(--shadow-soft)] grid gap-4">
              <fieldset className="grid grid-cols-2 gap-2">
                <legend className="text-sm font-medium mb-2">Kundentyp</legend>
                {(["privat", "gewerbe"] as const).map((t) => (
                  <label key={t} className={`cursor-pointer rounded-md border px-3 py-2.5 text-sm text-center ${customerType === t ? "border-primary bg-accent font-semibold text-[hsl(var(--gb-navy))]" : "border-input"}`}>
                    <input type="radio" name="kundentyp" value={t} checked={customerType === t} onChange={() => setCustomerType(t)} className="sr-only" />
                    {t === "privat" ? "Privatkunde" : "Gewerbekunde"}
                  </label>
                ))}
              </fieldset>

              <label className={labelCls}>Gewünschte Reinigungsleistung *
                <select name="leistung" required value={service} onChange={(e) => setService(e.target.value)} className={selectCls}>
                  <option value="" disabled>Bitte auswählen</option>
                  {gebaeudeFormServices.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className={labelCls}>Postleitzahl
                  <Input name="postleitzahl" inputMode="numeric" autoComplete="postal-code" placeholder="z. B. 09113" />
                </label>
                <label className={labelCls}>Ungefähre Fläche in m²
                  <Input name="flaeche" type="number" min={0} inputMode="decimal" placeholder="z. B. 80" />
                </label>
              </div>

              <div className="border-t border-border pt-4 grid gap-4">
                <h3 className="text-base font-bold text-[hsl(var(--gb-navy))]">Ihre Kontaktdaten</h3>
                <label className={labelCls}>Vor- und Nachname *
                  <Input name="name" required autoComplete="name" placeholder="Vor- und Nachname" />
                </label>
                {customerType === "gewerbe" && (
                  <label className={labelCls}>Firmenname
                    <Input name="firma" autoComplete="organization" placeholder="Firmenname" />
                  </label>
                )}
                <label className={labelCls}>Telefonnummer (oder E-Mail) *
                  <Input
                    name="telefon"
                    type="text"
                    required
                    autoComplete="tel"
                    placeholder="Telefonnummer oder E-Mail-Adresse"
                    aria-invalid={contactError ? true : undefined}
                    aria-describedby={contactError ? "telefon-error" : undefined}
                    onChange={() => { if (contactError) setContactError(""); }}
                  />
                  {contactError && (
                    <span id="telefon-error" className="text-xs font-medium text-destructive">
                      Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse an.
                    </span>
                  )}
                </label>
              </div>

              <label className={labelCls}>Nachricht
                <Textarea name="nachricht" rows={4} placeholder="Weitere Details zu Ihrer Anfrage" />
              </label>
              <label className="flex items-start gap-2 text-xs text-muted-foreground">
                <input type="checkbox" name="datenschutz" required className="mt-0.5" />
                <span>Ich habe die <a href="/datenschutz" className="underline">Datenschutzerklärung</a> zur Kenntnis genommen. *</span>
              </label>
              <Button type="submit" size="lg" disabled={submitting}>{submitting ? "Wird gesendet…" : "Anfrage senden"}</Button>
            </form>
          </div>
        </section>

        <h2 className="sr-only">Einsatzgebiet der Gebäudereinigung in Sachsen</h2>
        <EinsatzgebietSachsen description="Wir bieten individuelle Reinigungslösungen für Wohnungen, Häuser, Büros und Gewerberäume in Sachsen. Unser Einsatzgebiet umfasst Chemnitz, Dresden, Leipzig und die umliegenden Städte und Gemeinden." />

        {/* FAQ */}
        <section className="container mx-auto px-4 pb-8 md:pb-16 max-w-3xl">
          <h2 className="text-xl md:text-3xl font-extrabold tracking-tight text-[hsl(var(--gb-navy))] mb-3 md:mb-6">Häufig gestellte Fragen</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {gebaeudeFaqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`f${i}`} className="bg-card ring-1 ring-border/60 border-0 rounded-lg px-4 shadow-[0_2px_8px_-4px_hsl(var(--gb-navy)/0.15)] group [&>h3>button>svg.lucide-chevron-down]:hidden">
                <AccordionTrigger className="text-left text-sm md:text-base font-bold text-[hsl(var(--gb-navy))] hover:no-underline py-3">
                  <span className="flex-1">{q}</span>
                  <Plus className="h-4 w-4 text-primary shrink-0 ml-2 group-data-[state=open]:hidden" />
                  <Minus className="h-4 w-4 text-primary shrink-0 ml-2 hidden group-data-[state=open]:block" />
                </AccordionTrigger>
                <AccordionContent className="text-[hsl(var(--gb-text))] pb-3">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Final CTA */}
        <section className="container mx-auto px-3 md:px-4 pb-8 md:pb-16">
          <div className="relative overflow-hidden bg-[linear-gradient(120deg,hsl(var(--gb-navy))_0%,hsl(var(--primary))_55%,hsl(var(--primary)/0.85)_100%)] text-primary-foreground shadow-[0_20px_40px_-20px_hsl(var(--gb-navy)/0.6)] rounded-2xl p-6 md:p-12">
            <img src={logo} alt="" aria-hidden className="absolute -right-6 -bottom-6 w-40 md:w-64 opacity-10 pointer-events-none" />
            <Sparkles className="absolute top-5 right-5 h-7 w-7 opacity-60" aria-hidden />
            <h2 className="relative text-2xl md:text-4xl font-extrabold tracking-tight mb-2 md:mb-3 pr-8">Bereit für saubere Räumlichkeiten?</h2>
            <p className="relative max-w-xl mb-5 md:mb-7 opacity-95 text-sm md:text-base">Ob Zuhause, Büro oder Gewerbe – kontaktieren Sie uns jetzt und erhalten Sie ein individuelles, unverbindliches Angebot.</p>
            <Button size="lg" variant="secondary" className="relative w-full md:w-auto md:px-10 h-12 rounded-xl text-base font-bold bg-background text-primary hover:bg-background/90 shadow-[var(--shadow-medium)]" onClick={() => goToForm()}>
              <Calendar className="mr-2 h-4 w-4 text-primary" /> Jetzt Angebot anfragen
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
