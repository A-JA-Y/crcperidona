import Image from "next/image";
import NewsData from "@/data/newsData";
import Link from "next/link";

export default function NewsSection() {
  const latestNews = [...NewsData]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className="w-full bg-[#FAF8F4] py-16 px-6" id="news">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Heading */}
        <div className="text-center">
          <p className="uppercase text-xs tracking-widest text-[#DCA54A] mb-3">
            Latest News
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Market & Infrastructure Updates
          </h2>
        </div>

        {/* Latest News Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {latestNews.map((item) => (
            <Link key={item.id} href={`/news/${item.slug}`} className="block bg-white rounded shadow hover:shadow-lg transition">
              <Image
                src={item.image}
                alt={item.title}
                width={400}
                height={250}
                className="w-full h-[180px] object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <p className="text-xs text-[#DCA54A] mb-2">{item.category}</p>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Global Read More Button */}
        <div className="text-center mt-6">
          <Link
            href="/news"
            className="inline-block px-6 py-3 text-sm font-medium text-white bg-[#DCA54A] rounded hover:bg-[#C49A2B] transition-colors"
          >
            Read More News
          </Link>
        </div>
      </div>
    </section>
  );
}
