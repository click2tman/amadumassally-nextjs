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
          <p className="lead text-xl text-foreground/90 font-semibold italic">
            Land is not just dirt — it is archive.
          </p>

          <p>
            The land remembers what we forget. It remembers the footpaths carved by bare feet long before the plantations. It remembers the whisper of praise songs that rose in the dark when freedom was still a rumor. It remembers the pain and the planting, the weeping and the waiting. When we walk the Lowcountry&apos;s marshes today, we walk through layers of memory — a geography of endurance. The sweetgrass, the tides, the rice fields — all speak a language older than any deed. These landscapes are not merely scenic backdrops. They are archives, storing centuries of struggle, skill, and survival.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Land as Witness</h2>

          <p>
            On Hilton Head, the live oaks still twist like arms raised in prayer. At Harris Neck, Georgia, the descendants of the displaced still fight to reclaim their ancestral acres, taken during World War II for a military airfield that was never returned. Each lawsuit and community meeting there is more than a legal process — it is a spiritual one. It is an argument between memory and forgetting. The same soil that once bore the weight of bondage now carries the seeds of reclamation. When descendants stand on that land, the ground does not see ownership papers; it recognizes bloodlines. Every storm and harvest rewrites the archive, reminding us that memory is alive.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Across the Atlantic The Other Shore Remembers Too</h2>

          <p>
            Far away, in Sierra Leone&apos;s Sherbro River and Bunce Island called Bensali by locals — the land bears a similar ache. The mangroves grip rusted cannons, and the tide carries shells across the graves of unnamed ancestors. Yet when descendants from the Carolinas and Georgia visit and pour libation, something ancient stirs. The Atlantic is not just a barrier; it is a bridge that connects memory to itself. In 1989, when the first Gullah delegation stepped onto that island, they sang: &quot;We bring Sankofa… the circle is now complete.&quot; That song wasn&apos;t for ceremony. It was for the land a calling to reopen dialogue with the soil that birthed them. The earth listened. The circle began to close.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Land as Archive, Land as Heirloom</h2>

          <p>
            We live in a culture that sees land as commodity something to own, sell, or fence. But to the ancestors, land was kin. To lose it was to lose language, to lose rhythm, to lose place in the great conversation of being. That is why the fight for Harris Neck, Sapelo Island, and St. Helena is not nostalgia — it is continuity. On St. Helena Island, elders still say, &quot;Dis land don&apos; belong to we — we belong to dis land.&quot; That statement reverses everything Western law taught about ownership. It means that the earth itself has memory, and we are simply its stewards for a brief moment.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Proof Is in the Soil</h2>

          <p>
            Science now confirms what oral tradition always knew. Soil samples from old rice fields still carry the same grain DNA as the upland varieties from the Upper Guinea Coast. The patterns of irrigation mirror Mende and Temne systems in Sierra Leone&apos;s inland swamps. The knowledge crossed the ocean, buried in bodies but not erased. The land on both sides of the Atlantic tells a continuous story.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Work of Re-rooting</h2>

          <p>
            To stand on ancestral land whether Port Royal, Beaufort, or Bunce Island — is to feel time collapse. The question isn&apos;t just Who were they? but Who are we becoming because they endured? Preservation without participation is just storage. True remembrance demands re-rooting — working the land again, reviving the language, rebuilding what was scattered. The hush that once hid our prayers must now guide our plans. When we return to the land with awareness, we turn memorial into movement. That&apos;s what A Coven of Heirs is about — not simply remembering the past but entering into covenant with it.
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
