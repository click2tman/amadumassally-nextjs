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
          <p className="lead text-xl text-foreground/90 font-semibold italic">
            We were not born enslaved — we were born brilliant.
          </p>

          <p>
            They said we were born into chains. They were wrong. Before the crossing, there were empires that stretched beyond imagination — Mali, Songhai, and the rice-rich coastlines of Sierra Leone and Guinea. There were architects, navigators, linguists, and farmers who engineered systems so advanced that even in captivity, they rebuilt them from memory. The Gullah story does not begin on a plantation. It begins in the wetlands of West Africa, where rice bent like mirrored sunlight and ancestral tongues carried science in sound.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Africa Before the Atlantic</h2>

          <p>
            In the 1300s, the Mali Empire had already built universities, libraries, and gold trade routes linking the Sahara to the Atlantic. Centuries later, when Portuguese and British traders arrived on the Rice Coast, they met people who had mastered water management and inland navigation. These were the ancestors of the Gullah Geechee — Mende, Temne, Vai, Susu, Fulani, Balanta, and others. They spoke multiple languages, wove baskets not for decoration but for irrigation, and cultivated rice varieties that resisted saltwater. When Europeans &quot;discovered&quot; rice in the Carolinas, it was not discovery. It was transfer. Every terraced field in the Carolinas is an echo of an African engineer.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Brilliance They Couldn&apos;t Erase</h2>

          <p>
            The Atlantic slave trade tore bodies from homelands but could not erase the habits of thought. When these Africans were forced into the Carolina and Georgia Lowcountry, their knowledge became the backbone of plantation wealth. The very skills that built empires at home built fortunes abroad. That is the irony of history: those enslaved were specialists — not savages. Their expertise was their curse and their contribution. Rice fetched gold on the global market, and the planters who claimed genius for it never planted a seed without African guidance.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">The Rice Coast Connection</h2>

          <p>
            The &quot;Rice Coast,&quot; stretching from present-day Senegal to Liberia, became the crucible of this transfer. Ships like The Hare and The Andromache carried hundreds from Sierra Leone directly to Charleston and Port Royal. Traders like Henry Laurens and Richard Oswald documented their preference for captives &quot;acquainted with rice,&quot; especially from Sherbro, Mende, and Temne territories. Those records — once instruments of commerce — are now confessions of dependence. They prove that the Gullah Geechee world was not accidental. It was designed by displaced Africans who refused to forget how to farm, build, and pray.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Spiritual Systems of Survival</h2>

          <p>
            Before the crossing, the Poro and Sande societies of West Africa trained men and women in balance — between the seen and unseen. The Gullah praise house later became a reflection of that spiritual architecture. When we hear ring shouts or feel the rhythm of a shout song, we are not hearing imitation — we are hearing continuation. In the hush, you can still hear the call of ancestral teachers reminding us that spirituality was always science too — a way to order the world when the world became chaos.
          </p>

          <h2 className="font-display text-3xl font-bold mt-12 mb-6">Language as Bridge</h2>

          <p>
            From Temne verbs to Mende tonal patterns, from Vai rhythm to English structure, Gullah is linguistic testimony of survival through synthesis. It is not broken English — it is braided African genius. Even before ships crossed, coastal traders had already developed pidgin languages for commerce across ethnic lines. That flexibility — the ability to code-switch, blend, and create — became the survival skill that birthed Gullah. The grammar of resilience was already in place.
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
