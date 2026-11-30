import { prisma } from "@/lib/prisma";
import { getPublicMenu } from "@/lib/menu";
import { getWhatsAppOrderUrl } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/site-url";
import type { Metadata } from "next";
import {
  CorporateDirectoryClient,
  type CorporateFaq,
  type PublicCompanyInfo,
  type SamplePortalDish,
} from "./CorporateDirectoryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Corporate Lunch Portals & Office Catering Accra | Rich-Dons",
  description:
    "Streamline daily office lunches in Accra with Rich-Dons Catering. Individual employee ordering with synchronized office batch delivery, group discounts, and individually labeled packaging.",
  alternates: { canonical: "/corporate" },
  keywords: [
    "office lunch catering Accra",
    "corporate catering Ghana",
    "office food delivery Accra",
    "staff lunch service Accra",
    "company catering portal",
    "batch office lunch delivery",
    "Rich-Dons corporate",
  ],
  openGraph: {
    title: "Corporate Lunch Portals & Office Catering Accra | Rich-Dons",
    description:
      "Individual staff meal ordering with synchronized batch delivery. Free delivery, corporate discounts, and labeled packaging for offices across Accra.",
    url: "/corporate",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate Lunch Portals & Office Catering Accra | Rich-Dons",
    description:
      "Individual staff meal ordering with synchronized batch delivery for offices across Accra.",
  },
};

const corporateFaqs: CorporateFaq[] = [
  {
    question: "How can my company get an office lunch portal?",
    answer:
      "Register through the WhatsApp link on this page. Portal setup is free, has no minimum contract, and is completed within 24 hours.",
  },
  {
    question: "How do employees order and pay?",
    answer:
      "Employees pick their meals in their company portal and submit individually. Unlike standard solo orders (which pay directly online), corporate batch orders confirm availability and Mobile Money / Hubtel payment in WhatsApp so all office meals are coordinated into one on-time dropoff.",
  },
  {
    question: "How are office lunches delivered?",
    answer:
      "Orders for a registered company are grouped into one labeled batch delivery. The company portal shows its order cutoff and delivery time.",
  },
  {
    question: "Where do you provide office catering?",
    answer:
      "Active company portals listed on this page show their delivery location and schedule. Contact Rich-Dons to check availability for another workplace in Accra.",
  },
];

export default async function CorporateDirectoryPage() {
  const [rawCompanies, menuCategories] = await Promise.all([
    prisma.company.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
    }),
    getPublicMenu(),
  ]);

  const sampleDishes: SamplePortalDish[] = menuCategories
    .flatMap((cat) =>
      cat.items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        categoryName: cat.name,
      }))
    )
    .slice(0, 4);

  const companies: PublicCompanyInfo[] = rawCompanies.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    address: c.address,
    city: c.city,
    region: c.region,
    dropoffLocation: c.dropoffLocation,
    cutoffTime: c.cutoffTime,
    batchDeliveryTime: c.batchDeliveryTime,
    discountPercent: Number(c.discountPercent),
    freeDelivery: c.freeDelivery,
    customPackaging: c.customPackaging,
  }));

  const corporateSignupWhatsAppUrl = getWhatsAppOrderUrl(
    [
      "Hello Rich-Dons Catering! I'd like to register our office for a Corporate Lunch Portal:",
      "- Company Name: ",
      "- Approx. Staff Count: ",
      "- Delivery Address (Accra): ",
      "- Preferred Dropoff Time: ",
    ].join("\n")
  );

  const corporateSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Corporate Lunch Portals",
            item: `${SITE_URL}/corporate`,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Corporate Lunch Catering & Office Batch Delivery",
        serviceType: "Corporate Catering",
        provider: {
          "@type": "CateringService",
          name: "Rich-Dons Catering",
          url: SITE_URL,
          telephone: "+233591754764",
        },
        areaServed: {
          "@type": "City",
          name: "Accra",
          addressCountry: "GH",
        },
        description:
          "Synchronized daily office batch delivery with custom company portals, employee dish customization, and volume discounts across Accra.",
      },
      {
        "@type": "FAQPage",
        mainEntity: corporateFaqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(corporateSchema) }}
      />
      <CorporateDirectoryClient
        companies={companies}
        sampleDishes={sampleDishes}
        corporateSignupWhatsAppUrl={corporateSignupWhatsAppUrl}
        faqs={corporateFaqs}
      />
    </>
  );
}
