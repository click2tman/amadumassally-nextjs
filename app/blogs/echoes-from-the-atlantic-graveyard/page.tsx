import Image from "next/image";
import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/blog-ocean.jpg"
          alt="Atlantic Ocean"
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
            Echoes from the Atlantic Graveyard
          </h1>
          <time className="text-white/80">June 22, 2023</time>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20 px-6">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="lead text-xl text-foreground/90">
            The Atlantic Ocean holds within its depths the largest unmarked graveyard in human history—a testament to one of humanity's darkest chapters.
          </p>

          <p>
            An estimated 12 to 15 million Africans were forcibly transported across the Atlantic during the transatlantic slave trade. Of these, approximately 2 million did not survive the journey known as the Middle Passage. Their bodies rest in waters that have become both a graveyard and a memorial.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Middle Passage</h2>

          <p>
            The journey across the Atlantic was characterized by unimaginable suffering. Enslaved Africans were packed into the holds of ships in conditions that defied human dignity. Disease, malnutrition, and despair claimed countless lives during voyages that could last months.
          </p>

          <p>
            Yet even in these darkest moments, humanity persisted. Accounts tell of songs sung in darkness, of solidarity formed in suffering, of resistance both subtle and overt. The survival of millions through this ordeal speaks to a resilience that would become a hallmark of African American culture.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Remembrance and Honor</h2>

          <p>
            To remember the Middle Passage is not merely to recount historical facts—it is to honor the lives lost, to acknowledge the trauma inflicted, and to recognize the strength of those who survived. The Gullah Geechee people carry within their cultural DNA the memory of this crossing and the determination to ensure these stories are never forgotten.
          </p>

          <p>
            The echoes from the Atlantic graveyard remind us of our obligation to preserve these narratives, to educate future generations, and to work toward a world where such atrocities can never be repeated.
          </p>

          <div className="not-prose mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-200">
            <p className="text-foreground/70 mb-6">
              Experience the complete story in the Gullah Geechee Saga trilogy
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
