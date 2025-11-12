import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/home-image.jpg"
          alt="Amadu Massally"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            About Amadu Massally
          </h1>
          <p className="font-serif italic text-[clamp(1.1rem,2.5vw,1.5rem)] text-white/90">
            Historian, Educator, Storyteller
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              Amadu Massally is a historian, educator, and storyteller dedicated to preserving and sharing the rich cultural heritage of the Gullah Geechee people. Through meticulous research and powerful narrative, he brings to life the stories of resilience, culture, and identity that connect West Africa to the American South.
            </p>

            <p className="text-base leading-relaxed text-foreground/80 mb-6">
              Born with a deep connection to his ancestral roots, Amadu has spent decades researching the Gullah Geechee experience, from the pre-colonial societies of West Africa through the harrowing Middle Passage to the unique culture that developed in the coastal regions of the American South.
            </p>

            <p className="text-base leading-relaxed text-foreground/80 mb-6">
              His work combines rigorous historical scholarship with the art of storytelling, creating narratives that honor the complexity, dignity, and enduring spirit of the Gullah Geechee people. Through the Gullah Geechee Saga trilogy, he invites readers to witness history through the eyes of those who lived it.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-16 text-foreground">
            Journey & Milestones
          </h2>

          <div className="space-y-12">
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <span className="font-display text-2xl font-bold text-[#0A1A4F]">2020</span>
              </div>
              <div className="flex-grow border-l-2 border-[#0A1A4F]/20 pl-8 pb-8">
                <h3 className="font-bold text-xl mb-2">Published "Before The Crossing"</h3>
                <p className="text-foreground/70">
                  The first book in the Gullah Geechee Saga trilogy, exploring West African societies before the slave trade.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <span className="font-display text-2xl font-bold text-[#0A1A4F]">2021</span>
              </div>
              <div className="flex-grow border-l-2 border-[#0A1A4F]/20 pl-8 pb-8">
                <h3 className="font-bold text-xl mb-2">Published "The Crossing"</h3>
                <p className="text-foreground/70">
                  The second book chronicling the Middle Passage and its profound impact on African peoples.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <span className="font-display text-2xl font-bold text-[#0A1A4F]">2022</span>
              </div>
              <div className="flex-grow border-l-2 border-[#0A1A4F]/20 pl-8 pb-8">
                <h3 className="font-bold text-xl mb-2">Published "After The Crossing"</h3>
                <p className="text-foreground/70">
                  The final book exploring the development of Gullah Geechee culture in the American South.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
