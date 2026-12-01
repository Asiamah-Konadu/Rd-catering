'use client';

import { useState } from "react";
import {
  ChefHat,
  MessageCircle,
  PartyPopper,
  UsersRound,
  UtensilsCrossed,
  Sparkles,
  ShieldCheck,
  Flame,
  Phone,
  ChevronDown,
  Layers,
  Award,
} from "lucide-react";
import SandTypographyHero from "@/components/events/SandTypography";
import { EventPackageCalculator } from "@/components/events/EventPackageCalculator";
import { BUSINESS_CONTACT } from "@/lib/business";
import {
  DEFAULT_EVENT_PACKAGES_CONFIG,
  type EventPackagesConfig,
} from "@/lib/event-packages";
import AdSlot from "@/components/ads/AdSlot";

export type EventFaq = {
  question: string;
  answer: string;
};

type EventInquiryProps = {
  whatsappUrl: string | null;
  faqs?: EventFaq[];
  packageConfig?: EventPackagesConfig;
};

export function EventInquiryClient({
  whatsappUrl,
  faqs = [],
  packageConfig = DEFAULT_EVENT_PACKAGES_CONFIG,
}: EventInquiryProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <main className="events-page min-h-screen bg-[#fffaf5] text-[#211a16] selection:bg-amber-600 selection:text-white">
      {/* ─── 1. HERO SECTION (DOT TYPOGRAPHY WEBGL) ─────────────────── */}
      <SandTypographyHero
        heading="Make your gathering worth gathering for."
        subheading="From intimate dinners to milestone celebrations in Accra, we plan a menu that feels generous, considered, and unmistakably Ghanaian."
        ctaLabel="Calculate your package ↓"
        onCTAClick="#package-calculator"
      />

      {/* ─── 2. CELEBRATION PILLARS STRIP ───────────────────────────────── */}
      <section
        className="bg-[#181310] border-y border-[#322720] text-white py-8 px-4 sm:px-6"
        aria-label="Event catering categories"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: PartyPopper,
              title: "Weddings & Engagements",
              desc: "Traditional ceremonies, wedding receptions, and celebratory family banquets.",
            },
            {
              icon: UtensilsCrossed,
              title: "Corporate Galas",
              desc: "Executive dinners, annual galas, client banquets, and product launches.",
            },
            {
              icon: UsersRound,
              title: "Birthdays & Reunions",
              desc: "Milestone birthdays, anniversaries, and joyful family homecomings.",
            },
            {
              icon: ChefHat,
              title: "Bespoke Private Dining",
              desc: "Intimate multi-course meals with dedicated chef preparation.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-amber-500/30 transition-colors"
            >
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                <Icon size={22} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-black text-amber-100 tracking-tight">
                  {title}
                </h2>
                <p className="text-xs text-amber-200/60 leading-relaxed mt-1">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 3. BANQUET EXPERIENCE (WHY HOSTS CHOOSE RICH-DONS) ──────── */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto" aria-labelledby="experience-heading">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-200 text-amber-900 text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles size={13} className="text-amber-700" />
            <span>The Rich-Dons Catering Standard</span>
          </span>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-serif font-bold text-[#211a16] tracking-tight leading-tight"
          >
            Authentic Ghanaian Banquets. Elevated Presentation.
          </h2>
          <p className="mt-3 text-base text-[#68645a] leading-relaxed">
            Whether for 30 intimate guests or a reception of 500, we bring generous
            hospitality, rich slow-cooked flavors, and polished event staging to your table.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Flame,
              title: "Firewood & Authentic Flavors",
              body: "Slow-simmered Ghanaian Jollof, spiced waakye, grilled tender chicken, tilapia, beef, and fragrant local sauces prepared from scratch.",
            },
            {
              icon: Award,
              title: "Golden Chafing & Table Setup",
              body: "Gleaming golden and stainless roll-top chafing warmers and elevated presentation stations that harmonize with your event decor.",
            },
            {
              icon: Layers,
              title: "Tailored Multi-Course Menus",
              body: "Customized menus designed around your guest preferences, dietary requirements, course progressions, and budget parameters.",
            },
            {
              icon: ShieldCheck,
              title: "Dedicated Banquet Stewards",
              body: "Punctual kitchen setup, attentive food temperature management, smooth hot replenishment, and hospitable guest care.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#eadfd6] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 mb-5">
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-bold text-[#211a16] mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[#68645a] leading-relaxed">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 4. HOW WE PLAN YOUR EVENT (3 SIMPLE STEPS) ───────────────── */}
      <section className="bg-[#f7efe6] border-y border-[#eadfd6] py-18 px-4 sm:px-6" aria-labelledby="steps-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-widest text-[#c74325]">
              Seamless Planning
            </span>
            <h2
              id="steps-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-[#211a16] mt-1.5"
            >
              From First Discussion to the Final Course
            </h2>
            <p className="text-sm text-[#68645a] mt-2">
              Three straightforward steps to bring delicious Ghanaian food to your celebration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Estimate Your Package",
                text: "Compare Regular, Premium, Deluxe, or Custom tiers in our calculator—or jump straight onto WhatsApp to share your vision.",
              },
              {
                num: "02",
                title: "Curate & Confirm Menu",
                text: "We verify your event date in Accra, fine-tune dishes to your guest count and palate, and lock in final pricing.",
              },
              {
                num: "03",
                title: "Be a Guest at Your Event",
                text: "On event day, our kitchen arrives early with hot chafing setups and attentive service so you can relax and celebrate.",
              },
            ].map(({ num, title, text }) => (
              <div
                key={num}
                className="bg-white rounded-3xl p-7 border border-[#e4d6c8] shadow-xs relative overflow-hidden"
              >
                <span className="text-3xl font-serif font-black text-amber-700/20 absolute top-5 right-6">
                  {num}
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-600 text-white text-[11px] font-black mb-3">
                  Step {num}
                </span>
                <h3 className="text-lg font-bold text-[#211a16] mb-2">{title}</h3>
                <p className="text-sm text-[#68645a] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. INTERACTIVE PACKAGE CALCULATOR & WHATSAPP ─────────────── */}
      <EventPackageCalculator
        whatsappUrl={whatsappUrl}
        packageConfig={packageConfig}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <AdSlot slotKey="events_pre_faq" tone="light" />
      </div>

      {/* ─── 6. FREQUENTLY ASKED QUESTIONS (FAQ) ──────────────────────── */}
      {faqs.length > 0 && (
        <section className="py-20 px-4 sm:px-6 max-w-4xl mx-auto" aria-labelledby="faq-heading">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-widest text-[#c74325]">
              Common Inquiries
            </span>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-[#211a16] mt-1.5"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#68645a] mt-2">
              Everything you need to know about planning event catering with Rich-Dons.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-[#eadfd6] shadow-2xs overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4 font-bold text-sm sm:text-base text-[#211a16] hover:text-[#c74325] transition"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-amber-700 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#68645a] leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── 7. CLOSING BANNER & CONTACT ───────────────────────────────── */}
      <section className="bg-[#181310] border-t border-[#322720] py-16 px-4 sm:px-6 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-6">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400">
            Rich-Dons Catering · Accra
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white leading-tight">
            Ready to plan something memorable?
          </h2>
          <p className="text-sm text-amber-100/70 max-w-lg mx-auto leading-relaxed">
            Speak directly with our team on WhatsApp or call our kitchen to secure your date
            and discuss customized menus for your celebration.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#c74325] hover:bg-[#a8351c] text-white text-xs sm:text-sm font-black transition active:scale-95 shadow-lg"
              >
                <MessageCircle size={17} />
                <span>Discuss Your Event on WhatsApp</span>
              </a>
            )}
            <a
              href={`tel:+233${BUSINESS_CONTACT.phones[0].slice(1)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-black transition active:scale-95 border border-white/15"
            >
              <Phone size={16} />
              <span>Call Kitchen ({BUSINESS_CONTACT.phones[0]})</span>
            </a>
          </div>

          <div className="pt-6 text-xs text-amber-200/40">
            Delivering across Greater Accra · Monday–Saturday 10am–10pm · Sunday 11am–8pm
          </div>
        </div>
      </section>
    </main>
  );
}
