import Image from "next/image";
import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/blog-genesis.jpg"
          alt="Before the Crossing"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <Link
            href="/blogs"
            className="inline-block mb-4 text-white/80 hover:text-white transition-colors"
          >
            ← Back to Blog
          </Link>
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            Before the Crossing: The Gullah Genesis
          </h1>
          <time className="text-white/80">March 15, 2023</time>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20 px-6">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="lead text-xl text-foreground/90">
            Before the ships, before the chains, before the crossing—there were thriving civilizations, rich cultures, and complex societies across West Africa.
          </p>

          <p>
            The story of the Gullah Geechee people begins not in the Sea Islands of South Carolina and Georgia, but in the vibrant kingdoms and communities of West Africa. Understanding this genesis is essential to honoring the full scope of Gullah Geechee heritage.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">West African Societies</h2>

          <p>
            The regions that would later become sources of enslaved people were home to sophisticated political systems, advanced agriculture, intricate trade networks, and rich artistic traditions. The kingdoms of Kongo, Benin, and the empires of Mali and Songhai had developed complex governmental structures, educational systems, and cultural practices long before European contact.
          </p>

          <p>
            These societies were not monolithic. They encompassed diverse ethnic groups, languages, spiritual practices, and cultural traditions. The Mende, Temne, Vai, Gola, and many other peoples each contributed to the cultural tapestry that would eventually inform Gullah Geechee identity.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Cultural Continuity</h2>

          <p>
            Many elements of West African culture survived the Middle Passage and took root in the American South. Language patterns, spiritual practices, agricultural knowledge, artistic expressions, and social structures all carried forward, adapted, and evolved in the new environment of the Sea Islands.
          </p>

          <p>
            By understanding what came before the crossing, we can better appreciate the resilience and creativity required to maintain cultural identity in the face of systematic attempts to erase it. The Gullah Geechee people are living testaments to the enduring power of culture and community.
          </p>

          <div className="not-prose mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-200">
            <p className="text-foreground/70 mb-6">
              Learn more about the Gullah Geechee journey in the trilogy
            </p>
            <Link
              href="/books"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
            >
              Explore the Books →
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
