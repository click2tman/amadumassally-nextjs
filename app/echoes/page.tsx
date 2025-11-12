import Image from "next/image";

export default function Echoes() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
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
            Echoes
          </h1>
          <p className="font-serif italic text-[clamp(1.1rem,2.5vw,1.5rem)] text-white/90">
            Voices from the Past, Resonating Today
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              Echoes is a space dedicated to honoring the memory and legacy of those who came before. It is a testament to the resilience, courage, and enduring spirit of the Gullah Geechee people and their ancestors.
            </p>

            <p className="text-base leading-relaxed text-foreground/80 mb-6">
              Through these pages, we remember the millions who crossed the Atlantic, those who survived and those who did not, those who built communities against all odds, and those whose stories continue to shape our understanding of history and heritage.
            </p>

            <p className="text-base leading-relaxed text-foreground/80 mb-6">
              The echoes of their voices, their songs, their struggles, and their triumphs reverberate through time, reminding us of our shared humanity and the importance of preserving these stories for future generations.
            </p>
          </div>

          <div className="mt-16 bg-gray-50 rounded-2xl p-12 text-center border border-gray-200">
            <h2 className="font-display text-2xl font-bold mb-4 text-foreground">
              In Remembrance
            </h2>
            <p className="text-foreground/70 italic">
              "We are not makers of history. We are made by history."
            </p>
            <p className="text-foreground/60 mt-2">
              — Dr. Martin Luther King Jr.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
