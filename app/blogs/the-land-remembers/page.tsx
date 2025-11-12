import Image from "next/image";
import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/blog-land.jpg"
          alt="Sea Islands Landscape"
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
            The Land Remembers
          </h1>
          <time className="text-white/80">September 10, 2023</time>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20 px-6">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="lead text-xl text-foreground/90">
            The Sea Islands of South Carolina and Georgia are more than geographical locations—they are living repositories of memory, culture, and heritage.
          </p>

          <p>
            Walk through the marshlands and maritime forests of the Sea Islands, and you walk through history. The landscape itself tells stories: of rice fields cultivated with West African agricultural knowledge, of hidden meeting places where enslaved people gathered, of communities that formed and persevered against all odds.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Sacred Ground</h2>

          <p>
            For the Gullah Geechee people, these islands are ancestral lands imbued with spiritual significance. Every tidal creek, every live oak draped in Spanish moss, every plot of land cultivated over generations carries the imprint of those who came before.
          </p>

          <p>
            The relative isolation of the Sea Islands allowed Gullah Geechee culture to develop and flourish in ways that were not possible in other regions. Language patterns, spiritual practices, crafts, music, and foodways all retained stronger connections to West African roots while also adapting to new circumstances.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Preservation and Challenge</h2>

          <p>
            Today, the Gullah Geechee community faces new challenges. Development pressures, rising property values, and climate change all threaten both the physical landscape and the cultural heritage it supports. The struggle to preserve Gullah Geechee lands and traditions continues.
          </p>

          <p>
            Yet the land remembers, and through its memory, it teaches. By preserving these landscapes and the stories they hold, we ensure that future generations can connect with this unique heritage and understand its significance in the larger American story.
          </p>

          <div className="not-prose mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-200">
            <p className="text-foreground/70 mb-6">
              Discover the full journey in the Gullah Geechee Saga trilogy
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
