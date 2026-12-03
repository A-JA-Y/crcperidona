import type { Metadata } from "next";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy & Disclaimer | CRC The Peridona",
  description:
    "Privacy policy and disclaimer for the CRC The Peridona marketing website: how enquiry details are used and why project information is indicative.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Privacy Policy", path: "/privacy-policy" }])} />
      <PageBanner
        as="h1"
        eyebrow="Legal"
        title="Privacy Policy / Disclaimer"
        subtitle="Please read the following terms before using this website."
      />

      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 text-sm text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Disclaimer</h2>
            <p>
              This is not the official website of CRC Group. It belongs to an
              authorised channel partner for CRC The Peridona, for information and
              marketing purposes only. All rights for logos and images are reserved
              by the developer, CRC Group.
            </p>
            <p className="mt-3">
              By using or accessing this website you agree with the disclaimer without
              any limitation. By accessing this website, the viewer confirms that the
              information including brochures and marketing collaterals on this website
              are solely for informational purposes only, and the viewer has not relied
              on this information for making any booking or purchase in any project of
              the company.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Privacy Policy</h2>
            <p>
              We respect your privacy. Information submitted through enquiry forms on
              this website (such as name, phone number, and email) is used only to
              respond to your request and provide project-related information.
            </p>
            <p className="mt-3">
              We do not sell your personal data to third parties. Data may be shared
              with authorised representatives solely for the purpose of assisting you
              with project-related queries.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">What We Collect and Why</h2>
            <p>
              Enquiry forms ask for your name, phone number and, where offered, your email address.
              We use them to call or message you back, to send the brochure, price list or floor
              plans you requested, and to arrange a site visit.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Cookies and Analytics</h2>
            <p>
              This website uses Google Tag Manager and Microsoft Clarity to
              understand which pages are useful and where visitors leave. These tools may set
              cookies or record anonymised usage such as pages viewed, clicks and device type. You can block or delete
              cookies in your browser settings; the website will still work.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Your Choices</h2>
            <p>
              You can ask us to stop contacting you, or to correct or delete the details you
              shared, at any time by calling +91 7304216059 or using the Contact Us page. See also
              our{" "}
              <Link href="/terms-of-use" className="text-[#8a6416] underline">
                Terms of Use
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Accuracy of Information</h2>
            <p>
              Project details, pricing, floor plans, and availability mentioned on this
              website are indicative and subject to change without prior notice. Users
              are advised to verify all details with the authorised sales team and with
              the UP RERA registration (UPRERAPRJ298067/05/2025, verifiable at
              www.up-rera.in) before making any decision.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Contact</h2>
            <p>
              For any queries regarding this website, please visit our{" "}
              <Link href="/contact-us" className="text-[#8a6416] underline">
                Contact Us
              </Link>{" "}
              page or call +91 7304216059.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
