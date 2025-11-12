import Image from "next/image";

export default function Events() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/images/bg1.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            Events & Gatherings
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Book readings, talks, and community events celebrating Gullah Geechee culture
          </p>
        </div>
      </section>

      {/* Events Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-6 text-foreground">
            Upcoming Events
          </h2>
          <p className="text-lg text-foreground/70 mb-12">
            Check back soon for information about upcoming book readings, speaking engagements, and community gatherings.
          </p>

          <div className="bg-gray-50 rounded-2xl p-12 border border-gray-200">
            <p className="text-foreground/60 mb-6">
              Interested in hosting a book reading or inviting Amadu Massally to speak at your event?
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
