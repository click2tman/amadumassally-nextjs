import Image from "next/image";
import Link from "next/link";

export default function Books() {
  const books = [
    {
      title: "Before The Crossing",
      subtitle: "Book One - The African Genesis",
      image: "/images/book1.png",
      description: "Journey to pre-colonial West Africa and discover the rich societies, cultures, and peoples before the devastating impact of the transatlantic slave trade. This first volume sets the stage for understanding the Gullah Geechee heritage by honoring the civilizations from which it emerged.",
    },
    {
      title: "The Crossing",
      subtitle: "Book Two - The Middle Passage",
      image: "/images/book2.png",
      description: "Experience the harrowing journey across the Atlantic Ocean, as millions of Africans were forcibly transported to the Americas. This powerful narrative bears witness to unimaginable suffering while honoring the resilience and humanity that endured.",
    },
    {
      title: "After The Crossing",
      subtitle: "Book Three - The American South",
      image: "/images/book3.png",
      description: "Witness the birth and evolution of Gullah Geechee culture in the coastal regions of South Carolina and Georgia. This final volume celebrates the unique language, traditions, and community that emerged from tragedy and perseverance.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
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
            The Gullah Geechee Saga
          </h1>
          <p className="font-serif italic text-[clamp(1.1rem,2.5vw,1.5rem)] text-white/90">
            Three Books, One Epic Journey
          </p>
        </div>
      </section>

      {/* Books Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-20">
          {books.map((book, index) => (
            <div
              key={book.title}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="relative aspect-[2/3] max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <span className="inline-block px-4 py-2 bg-[#0A1A4F]/10 text-[#0A1A4F] rounded-full text-sm font-medium mb-4">
                  {book.subtitle}
                </span>
                <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
                  {book.title}
                </h2>
                <p className="text-lg leading-relaxed text-foreground/80 mb-8">
                  {book.description}
                </p>
                <Link
                  href={`/books/${book.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-6 text-foreground">
            Ready to Begin the Journey?
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Experience the complete Gullah Geechee Saga trilogy and discover the powerful story of heritage, resilience, and cultural identity.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
          >
            Get in Touch →
          </Link>
        </div>
      </section>
    </main>
  );
}
