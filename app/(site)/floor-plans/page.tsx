import type { Metadata } from "next";
import { pageMetadata, PROJECT_RESIDENCE, breadcrumbs } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import FloorPlanSection from "@/components/FloorPageSection";

import ModalWrapper from "@/components/ModalWrapper";
import StickyDownloadButton from "@/components/StickyButton";


export const metadata: Metadata = pageMetadata({
  title: "CRC The Peridona Floor Plans: 4, 4.5 & 5.5 BHK Layouts",
  description:
    "CRC The Peridona floor plans: 4, 4.5 and 5.5 BHK and penthouse layouts from 4,950 sq ft, each a full-floor home with a private lift lobby.",
  path: "/floor-plans",
  keywords:
    "CRC The Peridona floor plan, CRC The Peridona Greater Noida, CRC Peridona Jaypee Greens, luxury apartments Jaypee Greens, 4 BHK floor plan Greater Noida, penthouse Jaypee Greens",
});

const jsonLd = [
  breadcrumbs([{ name: "Floor Plans", path: "/floor-plans" }]),
  {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    ...PROJECT_RESIDENCE,
    numberOfAccommodationUnits: 341,
    accommodationFloorPlan: [
      { name: "4 BHK", numberOfBedrooms: 4 },
      { name: "4.5 BHK", numberOfBedrooms: 4 },
      { name: "5.5 BHK", numberOfBedrooms: 5 },
      { name: "Penthouse" },
    ].map((plan) => ({
      "@type": "FloorPlan",
      ...plan,
      isPlanForApartment: { "@type": "Apartment", name: `CRC The Peridona ${plan.name}` },
    })),
  },
];

export default function FloorPlansPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBanner
        eyebrow="Floor Plans"
        title="Floor Plans"
        subtitle="4 BHK, 4.5 BHK, 5.5 BHK and penthouse layouts from 4,950 sq ft — every plan a full-floor residence with a private lift lobby and 2-side views."
      />
      <ModalWrapper />
      <FloorPlanSection />
      <div className="relative">
        <StickyDownloadButton />
      </div>
    </>
  );
}
