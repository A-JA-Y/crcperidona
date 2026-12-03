import Image from "next/image";
import { linkableBlogs } from "@/data/blogData";
import Link from "next/link";

export default function BlogSection() {
  const latestBlogs = [...linkableBlogs]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className="w-full bg-white py-16 px-6" id="blog">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Heading */}
        <div className="text-center">
          <p className="uppercase text-xs tracking-widest text-[#DCA54A] mb-3">
            Our Blog
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Insights & Investment Guides
          </h2>
        </div>

        {/* Latest Blogs */}
        <div className="grid md:grid-cols-3 gap-6">
          {latestBlogs.map((item) => (
            <Link key={item.id} href={`/blog/${item.slug}`} className="block bg-[#FAF8F4] rounded shadow hover:shadow-lg transition">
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
            href="/blog"
            className="inline-block px-6 py-3 text-sm font-medium text-white bg-[#DCA54A] rounded hover:bg-[#C49A2B] transition-colors"
          >
            Read More Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
