"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import {
  Award,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  CircleCheckBig,
  Clock3,
  Home as HomeIcon,
  Lightbulb,
  Mail,
  MapPin,
  MapPinned,
  MessageSquareQuote,
  Phone,
  PhoneCall,
  PlugZap,
  Search,
  Send,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const services = [
  {
    icon: Wrench,
    title: "Dépannage électrique",
    description:
      "Panne, disjonction, prise ou éclairage défectueux : une réponse claire et une intervention rapide.",
    detail: "Urgences & recherches de panne",
  },
  {
    icon: ShieldCheck,
    title: "Mise en sécurité",
    description:
      "Diagnostic de votre installation, remplacement du tableau et protection des personnes et des biens.",
    detail: "Tableau & mise aux normes",
  },
  {
    icon: Lightbulb,
    title: "Installation & rénovation",
    description:
      "Un réseau électrique fiable, propre et pensé pour vos usages, du studio à la maison complète.",
    detail: "Neuf & rénovation",
  },
  {
    icon: PlugZap,
    title: "Équipements modernes",
    description:
      "Éclairage LED, prises connectées, domotique et borne de recharge : gagnez en confort au quotidien.",
    detail: "Confort & économies",
  },
];

const zones = [
  "[Votre ville]",
  "[Commune voisine 1]",
  "[Commune voisine 2]",
  "[Commune voisine 3]",
  "[Commune voisine 4]",
  "[Commune voisine 5]",
];

const reviews = [
  {
    text: "Intervention rapide et très professionnelle. Le problème a été trouvé immédiatement, avec des explications claires et un chantier laissé impeccable.",
    name: "Sophie L.",
    context: "Dépannage électrique",
  },
  {
    text: "Tableau électrique entièrement refait. Devis respecté, travail propre et délais tenus. Je recommande sans hésiter.",
    name: "Marc D.",
    context: "Mise en sécurité",
  },
  {
    text: "Très bon conseil pour l'éclairage de notre commerce. Le résultat est moderne, économique et vraiment réussi.",
    name: "Claire B.",
    context: "Éclairage professionnel",
  },
];

const faqs = [
  {
    question: "Dans quel délai pouvez-vous intervenir ?",
    answer:
      "Le délai dépend du type de panne et de votre localisation. Pour une urgence, appelez directement : vous saurez tout de suite si une intervention rapide est possible.",
  },
  {
    question: "Le devis est-il gratuit ?",
    answer:
      "Oui, le devis est gratuit pour les travaux planifiés. Après un premier échange, un rendez-vous peut être proposé pour évaluer précisément votre besoin.",
  },
  {
    question: "Intervenez-vous pour les particuliers et les professionnels ?",
    answer:
      "Oui. Les prestations peuvent couvrir les logements, commerces, bureaux et petits bâtiments professionnels, en dépannage comme en rénovation.",
  },
  {
    question: "Pouvez-vous remettre une installation ancienne en sécurité ?",
    answer:
      "Oui. Un diagnostic permet d'identifier les points à corriger avant de proposer une solution claire : tableau, protections, circuits ou mise à la terre.",
  },
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f6f7f5] text-[#101b2d]">
      <div className="demo-bar">
        <span className="demo-dot" aria-hidden="true" />
        <strong>Site de démonstration</strong>
        <span className="hidden sm:inline">—</span>
        <span>Votre nom, vos services et votre secteur ici</span>
      </div>

      <header className="site-header">
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <a href="#accueil" className="brand" aria-label="Retour à l'accueil">
            <span className="brand-mark" aria-hidden="true">
              <Zap size={22} strokeWidth={2.7} />
            </span>
            <span>
              <span className="brand-name">Électricité Martin</span>
              <span className="brand-tagline">Votre électricien local</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex" aria-label="Navigation principale">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#secteur">Secteur</a>
            <a className="nav-link" href="#realisations">Réalisations</a>
            <a className="nav-link" href="#avis">Avis</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="tel:+33233000000" className="hidden text-right md:block">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#667085]">Besoin d'un électricien ?</span>
              <span className="block text-base font-extrabold text-[#101b2d]">02 33 00 00 00</span>
            </a>
            <Button asChild className="h-11 rounded-full bg-[#f2c94c] px-5 font-extrabold text-[#101b2d] shadow-none hover:bg-[#ffd969]">
              <a href="#contact">Devis gratuit</a>
            </Button>
          </div>
        </div>
      </header>

      <section id="accueil" className="hero-section">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="shell relative grid items-center gap-12 py-14 lg:grid-cols-[1.08fr_.92fr] lg:py-20">
          <div className="relative z-10">
            <div className="eyebrow">
              <span className="status-pulse" aria-hidden="true" />
              Intervention à [Votre ville] et 30 km autour
            </div>

            <h1 className="mt-6 max-w-[760px] text-[clamp(2.65rem,6vw,5.4rem)] font-black leading-[.95] tracking-[-0.055em] text-white">
              Besoin d'un électricien <span className="text-[#f2c94c]">de confiance&nbsp;?</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#c8d0dc] sm:text-xl">
              Dépannage, rénovation et installations électriques. Un artisan local, réactif et soigneux pour votre maison ou votre entreprise.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-14 rounded-full bg-[#f2c94c] px-7 text-base font-extrabold text-[#101b2d] shadow-[0_12px_30px_rgba(242,201,76,.18)] hover:bg-[#ffd969]">
                <a href="tel:+33233000000">
                  <Phone size={19} fill="currentColor" />
                  Appeler maintenant
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 rounded-full border-white/25 bg-white/5 px-7 text-base font-bold text-white backdrop-blur hover:bg-white/10 hover:text-white">
                <a href="#contact">
                  Demander un devis
                  <ArrowRight size={18} />
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#d7dce4]">
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#f2c94c]" /> Devis clair et gratuit</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#f2c94c]" /> Artisan assuré</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#f2c94c]" /> Travail soigné</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1758101755915-462eddc23f57?auto=format&fit=crop&fm=jpg&q=85&w=1400"
              alt="Électricien professionnel contrôlant un tableau électrique"
              className="hero-image"
            />
            <div className="image-shade" aria-hidden="true" />
            <div className="google-card" aria-label="Exemple de présence dans une recherche Google locale">
              <div className="flex items-center gap-2 border-b border-[#e4e7ec] px-4 py-3 text-xs font-bold text-[#667085]">
                <Search size={15} />
                <span>électricien près de moi</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#667085]">Résultat local</p>
                    <p className="mt-1 font-extrabold text-[#101b2d]">Électricité Martin</p>
                  </div>
                  <span className="rounded-full bg-[#eaf7ee] px-2.5 py-1 text-[11px] font-extrabold text-[#217a3b]">Ouvert</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs font-bold text-[#667085]">
                  <span className="text-[#e7a600]">★★★★★</span>
                  <span>4,9 · Avis clients</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <span className="google-action"><Phone size={13} /> Appeler</span>
                  <span className="google-action"><MapPin size={13} /> Itinéraire</span>
                </div>
              </div>
            </div>
            <div className="availability-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2c94c] text-[#101b2d]"><Clock3 size={20} /></span>
              <span>
                <strong className="block text-sm text-white">Réponse rapide</strong>
                <span className="text-xs text-[#b7c0cd]">Du lundi au samedi</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="conversion-strip" aria-label="Bénéfices du site">
        <div className="shell grid gap-0 md:grid-cols-3">
          <div className="conversion-step">
            <span className="step-number">01</span>
            <span><strong>Trouvé sur Google</strong><small>quand le client vous cherche</small></span>
          </div>
          <div className="conversion-step">
            <span className="step-number">02</span>
            <span><strong>Rassuré en quelques secondes</strong><small>par une image professionnelle</small></span>
          </div>
          <div className="conversion-step">
            <span className="step-number">03</span>
            <span><strong>Transformé en appel ou devis</strong><small>grâce aux actions visibles</small></span>
          </div>
        </div>
      </section>

      <section id="services" className="section-pad bg-[#f6f7f5]">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Services</p>
              <h2>Une réponse fiable pour chaque besoin électrique.</h2>
            </div>
            <p>Particuliers, commerces et petites entreprises : présentez immédiatement les prestations qui déclenchent le plus de demandes.</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon"><Icon size={23} strokeWidth={2.2} /></div>
                  <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#8a6b0e]">{service.detail}</p>
                  <h3 className="mt-2 text-xl font-black tracking-[-.02em] text-[#101b2d]">{service.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#667085]">{service.description}</p>
                  <a href="#contact" className="service-link">Parler de mon projet <ArrowRight size={16} /></a>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-[#101b2d] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2c94c] text-[#101b2d]"><Zap size={21} /></span>
              <span><strong className="block text-lg">Vous ne voyez pas votre besoin ?</strong><span className="mt-1 block text-sm text-[#b7c0cd]">Décrivez-le en quelques mots : vous obtenez une première réponse rapidement.</span></span>
            </div>
            <Button asChild variant="outline" className="h-11 rounded-full border-white/25 bg-white/5 px-5 font-bold text-white hover:bg-white/10 hover:text-white">
              <a href="#contact">Poser ma question <ArrowRight size={16} /></a>
            </Button>
          </div>
        </div>
      </section>

      <section className="proof-section">
        <div className="shell grid items-stretch gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          <div className="proof-visual">
            <img
              src="https://images.pexels.com/photos/5691590/pexels-photo-5691590.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Artisan électricien installant des prises électriques"
              className="proof-image"
            />
            <div className="proof-label">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2c94c] text-[#101b2d]"><Award size={20} /></span>
              <span><strong>Votre savoir-faire</strong><small>mis en valeur avec justesse</small></span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="section-kicker">Pourquoi vous choisir</p>
            <h2 className="max-w-2xl text-[clamp(2.15rem,4.8vw,4rem)] font-black leading-[1.01] tracking-[-.05em] text-[#101b2d]">
              Le sérieux d'un artisan local, visible avant même le premier appel.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#667085] sm:text-lg">
              Un client ne choisit pas seulement un prix. Il cherche une entreprise joignable, rassurante et proche de chez lui. Chaque élément du site répond à ces trois attentes.
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <div className="trust-card">
                <ShieldCheck size={22} />
                <span><strong>Garanties visibles</strong><small>Assurances, qualifications et engagements</small></span>
              </div>
              <div className="trust-card">
                <CalendarCheck2 size={22} />
                <span><strong>Disponibilité claire</strong><small>Horaires et délais sans ambiguïté</small></span>
              </div>
              <div className="trust-card">
                <MapPinned size={22} />
                <span><strong>Ancrage local</strong><small>Votre secteur compris au premier regard</small></span>
              </div>
              <div className="trust-card">
                <Star size={22} />
                <span><strong>Avis mis en avant</strong><small>La preuve sociale au bon moment</small></span>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#ead98e] bg-[#fff9e5] px-5 py-4 text-sm leading-6 text-[#5e4b0e]">
              <strong>Template entièrement personnalisable :</strong> nom, couleurs, logo, qualifications, photos, prestations et communes desservies.
            </div>
          </div>
        </div>
      </section>

      <section id="secteur" className="local-seo-section">
        <div className="local-grid" aria-hidden="true" />
        <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <p className="section-kicker !text-[#f2c94c]">Référencement local</p>
            <h2 className="max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)] font-black leading-[1] tracking-[-.05em] text-white">
              Quand un client cherche « électricien <span className="text-[#f2c94c]">[Votre ville]</span> », il doit tomber sur vous.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#bdc6d2]">
              Le contenu reprend naturellement votre métier, votre zone d'intervention et vos prestations. Google comprend où vous travaillez — et vos futurs clients comprennent comment vous contacter.
            </p>

            <div className="mt-9 flex flex-wrap gap-2.5" aria-label="Exemples de communes desservies">
              {zones.map((zone) => (
                <span className="zone-chip" key={zone}><MapPin size={14} />{zone}</span>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#8f9baa]">Les communes, titres et textes seront adaptés à la zone réelle de l'artisan.</p>
          </div>

          <div className="seo-demo-card">
            <div className="seo-search-bar">
              <Search size={18} />
              <span>électricien [Votre ville]</span>
              <span className="ml-auto rounded-full bg-[#edf1f5] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.08em] text-[#667085]">Google</span>
            </div>
            <div className="seo-result">
              <p className="text-xs text-[#52657d]">www.electricite-martin.fr › electricien-votre-ville</p>
              <p className="mt-2 text-xl font-bold leading-7 text-[#1759a8]">Électricien à [Votre ville] — Dépannage & installation</p>
              <p className="mt-2 text-sm leading-6 text-[#475467]">Artisan électricien local. Intervention rapide, devis gratuit, rénovation et mise en sécurité de votre installation...</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <span className="seo-action"><PhoneCall size={16} /> Appeler</span>
                <span className="seo-action"><Send size={16} /> Demander un devis</span>
              </div>
            </div>
            <div className="seo-flow">
              <div><span>1</span><strong>Recherche locale</strong></div>
              <ArrowRight size={17} />
              <div><span>2</span><strong>Votre site</strong></div>
              <ArrowRight size={17} />
              <div><span>3</span><strong>Nouvel appel</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section id="realisations" className="section-pad bg-white">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Réalisations</p>
              <h2>Montrez la qualité du travail. Avant que le client ne demande le prix.</h2>
            </div>
            <p>Quelques photos bien choisies suffisent à rendre le savoir-faire concret et à renforcer la confiance.</p>
          </div>

          <div className="work-grid mt-12">
            <article className="work-card work-card-large">
              <img
                src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Câblage propre d'un tableau électrique"
              />
              <div className="work-overlay">
                <span className="work-tag">Mise en sécurité</span>
                <h3>Remplacement d'un tableau électrique</h3>
                <p>[Votre ville] · Exemple de réalisation</p>
              </div>
            </article>
            <article className="work-card work-card-small">
              <img
                src="https://images.pexels.com/photos/9679179/pexels-photo-9679179.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Technicien intervenant sur un tableau électrique"
              />
              <div className="work-overlay">
                <span className="work-tag">Diagnostic</span>
                <h3>Recherche de panne et remise en service</h3>
                <p>[Commune voisine] · Exemple de réalisation</p>
              </div>
            </article>
            <article className="work-text-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2c94c] text-[#101b2d]"><HomeIcon size={23} /></div>
              <p className="mt-8 text-xs font-black uppercase tracking-[.15em] text-[#8a6b0e]">Chez vos clients</p>
              <h3 className="mt-3 text-2xl font-black tracking-[-.035em]">Vos chantiers deviennent vos meilleures preuves.</h3>
              <p className="mt-4 text-[15px] leading-7 text-[#667085]">Après personnalisation, cette section accueillera vos vraies photos avec le type de travaux et la commune.</p>
              <a href="#contact" className="service-link !right-auto !bottom-0 !left-0">Demander une intervention <ArrowRight size={16} /></a>
            </article>
          </div>

          <div className="process-panel">
            <div className="process-intro">
              <p className="section-kicker !mb-3">Comment ça se passe</p>
              <h3>Simple pour le client. Efficace pour l'artisan.</h3>
            </div>
            <div className="process-steps">
              <div><span>1</span><strong>Le client vous trouve</strong><small>sur Google ou par recommandation</small></div>
              <div><span>2</span><strong>Il décrit son besoin</strong><small>par téléphone ou formulaire</small></div>
              <div><span>3</span><strong>Vous le rappelez</strong><small>avec les bonnes informations</small></div>
            </div>
          </div>
        </div>
      </section>

      <section id="avis" className="reviews-section">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Avis Google</p>
            <h2 className="text-[clamp(2.1rem,4.8vw,3.9rem)] font-black leading-[1.02] tracking-[-.05em]">La confiance se construit aussi avec les mots de vos clients.</h2>
            <p className="mt-5 text-base leading-7 text-[#667085]">Exemples de présentation — les vrais avis de l'artisan prendront leur place ici.</p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="flex items-center justify-between">
                  <span className="flex gap-0.5 text-[#e7a600]" aria-label="5 étoiles">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}</span>
                  <MessageSquareQuote size={23} className="text-[#d0d5dd]" />
                </div>
                <blockquote>« {review.text} »</blockquote>
                <div className="mt-auto flex items-center gap-3 border-t border-[#e4e7ec] pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101b2d] text-sm font-black text-[#f2c94c]">{review.name.charAt(0)}</span>
                  <span><strong>{review.name}</strong><small>{review.context} · Exemple</small></span>
                </div>
              </article>
            ))}
          </div>

          <div className="rating-summary">
            <div><span className="text-3xl font-black">4,9</span><span className="ml-2 text-[#e7a600]">★★★★★</span></div>
            <p><strong>Une excellente réputation locale</strong><span>Votre note et votre nombre d'avis Google seront affichés ici.</span></p>
            <Button asChild variant="outline" className="h-11 rounded-full border-[#d0d5dd] bg-white px-5 font-bold hover:bg-[#f8f9fa]">
              <a href="#contact">Obtenir un devis <ArrowRight size={16} /></a>
            </Button>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="shell grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="section-kicker">Questions fréquentes</p>
            <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] font-black leading-[1.02] tracking-[-.05em]">Répondre avant même que le client hésite.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#667085]">Des réponses utiles rassurent les visiteurs et enrichissent le contenu compris par Google.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>
                  <span>{faq.question}</span>
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="shell grid overflow-hidden rounded-[30px] bg-[#101b2d] lg:grid-cols-[.88fr_1.12fr]">
          <div className="contact-copy">
            <p className="section-kicker !text-[#f2c94c]">Parlons de votre besoin</p>
            <h2>Un problème électrique ? Obtenez une réponse claire.</h2>
            <p className="mt-6 text-base leading-8 text-[#bdc6d2]">Appelez directement ou laissez vos coordonnées. L'artisan dispose des informations utiles pour vous rappeler efficacement.</p>

            <div className="mt-9 space-y-4">
              <a href="tel:+33233000000" className="contact-line"><span><Phone size={20} /></span><p><small>Téléphone</small><strong>02 33 00 00 00</strong></p></a>
              <a href="mailto:contact@electricite-martin.fr" className="contact-line"><span><Mail size={20} /></span><p><small>E-mail</small><strong>contact@electricite-martin.fr</strong></p></a>
              <div className="contact-line"><span><MapPin size={20} /></span><p><small>Zone d'intervention</small><strong>[Votre ville] et 30 km autour</strong></p></div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-7 text-xs leading-6 text-[#8f9baa]">
              Coordonnées de démonstration — elles seront remplacées par celles de l'artisan.
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="success-state" aria-live="polite">
                <span><CircleCheckBig size={34} /></span>
                <h3>La demande est prête à partir.</h3>
                <p>Dans la version finale, elle sera envoyée directement à l'adresse e-mail de l'artisan.</p>
                <Button type="button" variant="outline" onClick={() => setSubmitted(false)} className="mt-6 h-11 rounded-full px-5 font-bold">Tester à nouveau</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div>
                  <p className="text-xs font-black uppercase tracking-[.16em] text-[#8a6b0e]">Demande de devis</p>
                  <h3 className="mt-2 text-2xl font-black tracking-[-.035em]">Décrivez votre projet en 1 minute</h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="field-label">Nom et prénom
                    <Input required name="name" placeholder="Jean Dupont" className="form-control" />
                  </label>
                  <label className="field-label">Téléphone
                    <Input required name="phone" type="tel" placeholder="06 00 00 00 00" className="form-control" />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="field-label">Code postal
                    <Input required name="postalCode" inputMode="numeric" placeholder="50000" className="form-control" />
                  </label>
                  <label className="field-label">Type de besoin
                    <Select required name="service">
                      <SelectTrigger className="form-control w-full"><SelectValue placeholder="Choisir une prestation" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="depannage">Dépannage</SelectItem>
                        <SelectItem value="renovation">Rénovation</SelectItem>
                        <SelectItem value="tableau">Tableau électrique</SelectItem>
                        <SelectItem value="eclairage">Éclairage</SelectItem>
                        <SelectItem value="autre">Autre demande</SelectItem>
                      </SelectContent>
                    </Select>
                  </label>
                </div>
                <label className="field-label">Votre message
                  <Textarea required name="message" placeholder="Expliquez brièvement le problème ou les travaux souhaités..." className="form-control min-h-28 resize-none" />
                </label>
                <Button type="submit" className="h-[52px] w-full rounded-full bg-[#f2c94c] text-base font-extrabold text-[#101b2d] hover:bg-[#ffd969]">
                  Envoyer ma demande <Send size={17} />
                </Button>
                <p className="text-center text-xs leading-5 text-[#667085]">Formulaire de démonstration · Aucun envoi réel à cette étape</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main">
            <div>
              <a href="#accueil" className="brand !text-white">
                <span className="brand-mark !bg-[#f2c94c] !text-[#101b2d]"><Zap size={22} /></span>
                <span><span className="brand-name">Électricité Martin</span><span className="brand-tagline !text-[#8f9baa]">Votre électricien local</span></span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#8f9baa]">Dépannage, rénovation et installations électriques à [Votre ville] et dans les communes voisines.</p>
            </div>
            <div className="footer-links"><strong>Navigation</strong><a href="#services">Services</a><a href="#secteur">Secteur</a><a href="#realisations">Réalisations</a><a href="#avis">Avis clients</a></div>
            <div className="footer-links"><strong>Prestations</strong><a href="#services">Dépannage</a><a href="#services">Mise en sécurité</a><a href="#services">Rénovation</a><a href="#services">Équipements modernes</a></div>
            <div className="footer-links"><strong>Contact</strong><a href="tel:+33233000000">02 33 00 00 00</a><a href="mailto:contact@electricite-martin.fr">contact@electricite-martin.fr</a><span>[Adresse artisan]</span><span>[Horaires]</span></div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Électricité Martin · Site de démonstration</span>
            <span>Mentions légales · Politique de confidentialité</span>
          </div>
        </div>
      </footer>

      <div className="mobile-actions md:hidden">
        <a href="tel:+33233000000" className="mobile-call"><Phone size={18} fill="currentColor" /> Appeler</a>
        <a href="#contact" className="mobile-quote">Devis gratuit <ArrowRight size={17} /></a>
      </div>
    </main>
  );
}
