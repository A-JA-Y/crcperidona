// The banner title is decorative on most pages (each page has its own <h1> below it),
// so it renders as a paragraph by default to keep headings in order: one H1, then H2, H3.
// Pass as="h1" on pages where the banner title is the page's only main heading.
export default function PageBanner({ title, subtitle, eyebrow, as: Tag = "p" }) {
  return (
    <section className="w-full bg-[#F0E6C5] lg:bg-[#FAF8F4] py-12 px-6 border-b border-[#e5dcc5]">
      <div className="max-w-5xl mx-auto text-center">
        {eyebrow ? (
          <p className="uppercase text-xs tracking-widest text-[#8a6416] mb-3">
            {eyebrow}
          </p>
        ) : null}
        <Tag className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          {title}
        </Tag>
        {subtitle ? (
          <p className="text-gray-700 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
