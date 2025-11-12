import Image from "next/image";
import Link from "next/link";

export default function Blogs() {
  const blogPosts = [
    {
      title: "Before the Crossing: The Gullah Genesis",
      slug: "before-the-crossing-the-gullah-genesis",
      excerpt: "Explore the rich West African societies and cultures that existed before the transatlantic slave trade, forming the foundation of Gullah Geechee heritage.",
      image: "/images/blog-genesis.jpg",
      date: "2023-03-15",
    },
    {
      title: "Echoes from the Atlantic Graveyard",
      slug: "echoes-from-the-atlantic-graveyard",
      excerpt: "Reflecting on the Middle Passage and honoring the millions of lives lost during the harrowing journey across the Atlantic Ocean.",
      image: "/images/blog-ocean.jpg",
      date: "2023-06-22",
    },
    {
      title: "The Land Remembers",
      slug: "the-land-remembers",
      excerpt: "Discovering how the landscapes of the Sea Islands hold memories and continue to tell the stories of Gullah Geechee ancestors.",
      image: "/images/blog-land.jpg",
      date: "2023-09-10",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/images/bg3.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            Insights & Reflections
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Articles exploring Gullah Geechee history, culture, and heritage
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group"
              >
                <article className="h-full bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#0A1A4F]/30 transition-all hover:shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  <div className="p-6">
                    <time className="text-sm text-foreground/60 mb-2 block">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                    <h2 className="font-display text-2xl font-bold mb-3 text-foreground group-hover:text-[#0A1A4F] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-foreground/70 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 text-[#0A1A4F] font-medium flex items-center gap-2">
                      Read More
                      <span className="group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
