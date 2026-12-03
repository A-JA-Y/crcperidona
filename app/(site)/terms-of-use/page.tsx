import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import JsonLd from "@/components/JsonLd";
import { RERA_NO } from "@/components/ProjectSnapshot";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use | CRC The Peridona",
  description:
    "Terms of use for thecrcperidona.com: who runs the site, why prices and plans are indicative, and how enquiry details you share are used.",
  path: "/terms-of-use",
});

const h2 = "text-lg font-semibold text-gray-900 mb-3";

export default function TermsOfUsePage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Terms of Use", path: "/terms-of-use" }])} />
      <PageBanner
        as="h1"
        eyebrow="Legal"
        title="Terms of Use"
        subtitle="Please read these terms before using this website or sending an enquiry."
      />

      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 text-sm text-gray-700 leading-relaxed">
          <div>
            <h2 className={h2}>Who runs this website</h2>
            <p>
              thecrcperidona.com is run by{" "}
              <a
                href="https://realrevenue.in"
                target="_blank"
                rel="noopener"
                className="text-[#8a6416] underline"
              >
                realrevenue.in
              </a>
              , an authorised channel partner for CRC The Peridona. It is not the official website
              of CRC Group or of the project. Logos, renders and images belong to the developer, CRC
              Group, and are used for information and marketing purposes only.
            </p>
          </div>

          <div>
            <h2 className={h2}>Prices, plans and areas are indicative</h2>
            <p>
              The prices, floor plans, areas, specifications, amenities, timelines and availability
              shown on this website are indicative. Figures marked with an asterisk (*), including
              the tentative price of ₹12.5 Cr* onwards, are subject to change by the developer
              without notice and exclude registration, stamp duty, GST and other statutory charges.
              Pictures and walkthroughs may be artistic impressions.
            </p>
            <p className="mt-3">
              The binding record for the project is its UP RERA registration ({RERA_NO}), which you
              can check at{" "}
              <a
                href="https://www.up-rera.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8a6416] underline"
              >
                www.up-rera.in
              </a>
              , together with the developer&apos;s allotment documents. Please verify every detail with
              them and with the sales team before you book or pay anything.
            </p>
          </div>

          <div>
            <h2 className={h2}>How your enquiry details are used</h2>
            <p>
              When you submit a form or call us, the name, phone number and email you share are used
              to answer your enquiry: to send the brochure, price list or floor plans you asked for,
              to arrange a site visit, and to follow up about CRC The Peridona. They may be shared
              with the developer and its authorised representatives for that purpose only. We do not
              sell your details. The{" "}
              <Link href="/privacy-policy" className="text-[#8a6416] underline">
                Privacy Policy
              </Link>{" "}
              explains this in full, including the analytics this site uses.
            </p>
          </div>

          <div>
            <h2 className={h2}>Using this website</h2>
            <p>
              You may read, download and share the information on this website for your own
              decision about buying a home. You may not copy it for commercial use, misrepresent it
              as the developer&apos;s offer, or try to disrupt the website. Links to other websites are
              provided for convenience; we are not responsible for their content.
            </p>
          </div>

          <div>
            <h2 className={h2}>No offer or advice</h2>
            <p>
              Nothing on this website is an offer, a contract or financial, legal or tax advice. A
              booking is governed only by the developer&apos;s application form, allotment letter and
              agreement for sale. By using this website you accept these terms and the disclaimer in
              the footer.
            </p>
          </div>

          <div>
            <h2 className={h2}>Contact</h2>
            <p>
              Questions about these terms can go to the team on +91 7304216059 or through the{" "}
              <Link href="/contact-us" className="text-[#8a6416] underline">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
