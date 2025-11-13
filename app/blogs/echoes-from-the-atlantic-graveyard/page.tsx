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
          <p className="lead text-xl text-foreground/90 font-semibold italic">
            The ocean is a graveyard, but also a mirror.
          </p>

          <p>
            The ocean does not forget. It moves with memory wave after wave, carrying the whispers of those who never reached shore. Between the Rice Coast and the Carolinas, it holds a history written not in ink, but in salt and sorrow. The Atlantic was once called a &quot;Middle Passage,&quot; but that phrase hides more than it reveals. This was no passage — it was a crossing of rupture and resilience. For millions, the ocean was both grave and genesis, ending one story and beginning another.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Graveyard We Sail Over</h2>

          <p>
            Every mile of ocean between Sierra Leone and South Carolina is haunted by the names we cannot know. Ships like The Hare, The Andromache, and The Chance left from Bunce Island, carrying cargo they called &quot;prime slaves.&quot; Yet the manifests record how many &quot;perished at sea,&quot; reducing lives to loss counts. But what the ledgers call waste, the ocean calls witness. The waves still carry their echoes. On quiet days at Bunce Island, when the tide recedes, villagers say they hear faint voices — a murmur like song. Some call it superstition. Others call it sound memory. Either way, it is history refusing to drown.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Libation as Testimony</h2>

          <p>
            When we pour libation water to water we are not performing a ritual of mourning. We are reopening a courtroom. The act itself is declaration: We remember, and therefore you remain. In Port Royal, South Carolina, I have poured libation three times — not out of habit, but as conversation. Each time, I learned something new. The last time, I discovered that a ship named Chance landed there in 1800 with 58 captives from Sierra Leone. It was as if the water had been waiting to speak. That is how remembrance works. It waits for the living to ask the right question.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Ocean as Mirror</h2>

          <p>
            If the land holds the bones, the ocean holds the breath. Its surface reflects us — descendants of those who survived, inheritors of both trauma and tenacity. To stare at that water is to meet one&apos;s own reflection and realize how much of our DNA is salt. Across centuries, communities on both sides of the Atlantic have reclaimed that space as sacred ground. In Sierra Leone, the women of Senehun Ngola sing the Mende funeral song that once resurfaced in Georgia. In the Carolinas, Gullah elders sing spirituals whose rhythms recall the same West African cadences. Two continents, one call-and-response. The Atlantic isn&apos;t dividing us. It&apos;s rehearsing us teaching the next generation how to remember across distance.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Science of Remembrance</h2>

          <p>
            Historians once said the ocean erased everything. But research and sonar now reveal traces — the outlines of wrecked ships, chains fused by salt, ballast stones from Bunce Island still lying on the seabed. Archaeologists call them artifacts. I call them ancestors. These submerged sites are more than relics of commerce. They are underwater archives of African genius — people who carried languages, technologies, and faith across terror and made something new in the New World. When we teach history, we must stop at the shoreline and look seaward too. The story does not end on land.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Libation, Not Lament</h2>

          <p>
            We pour not only to grieve, but to give thanks — because those who didn&apos;t survive gave us the gift of purpose. Their silence birthed our sound. Their crossing birthed a people who refused to vanish. So when the Gullah Geechee descendants stand at water&apos;s edge and whisper, &quot;We remember,&quot; the Atlantic listens. It returns the echo. The libation ripples outward, carrying word to the other side — to Bensali, to Senehun, to every shore where ancestors wait to be acknowledged.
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
