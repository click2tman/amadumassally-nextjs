import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="/images/bg1.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <h1 className="font-display text-[clamp(2rem,6vw,4rem)] font-bold mb-6">
            The Gullah Geechee Saga
          </h1>
          <p className="font-serif italic text-[clamp(1.2rem,3vw,1.8rem)] text-white/90 mb-8">
            An Epic Journey Through African American Heritage
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/books"
              className="px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition-all text-white font-medium"
            >
              Explore the Trilogy →
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-xl ring-1 ring-white/15 transition-all text-white font-medium"
            >
              About the Author
            </Link>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-center mb-4 text-foreground">
            The Trilogy
          </h2>
          <p className="text-center text-foreground/70 text-lg mb-16 max-w-3xl mx-auto">
            Three interconnected novels that chronicle the Gullah Geechee experience from West Africa to the American South
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Book 1 */}
            <div className="group">
              <div className="relative aspect-[2/3] mb-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/book1.png"
                  alt="Before The Crossing - Book 1"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                Before The Crossing
              </h3>
              <p className="text-foreground/70 text-sm">
                Book One - The African Genesis
              </p>
            </div>

            {/* Book 2 */}
            <div className="group">
              <div className="relative aspect-[2/3] mb-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/book2.png"
                  alt="The Crossing - Book 2"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                The Crossing
              </h3>
              <p className="text-foreground/70 text-sm">
                Book Two - The Middle Passage
              </p>
            </div>

            {/* Book 3 */}
            <div className="group">
              <div className="relative aspect-[2/3] mb-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/book3.png"
                  alt="After The Crossing - Book 3"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                After The Crossing
              </h3>
              <p className="text-foreground/70 text-sm">
                Book Three - The American South
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
            >
              Learn More About the Books →
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-foreground text-white relative overflow-hidden">
        <Image
          src="/images/bg3.png"
          alt="Background"
          fill
          className="object-cover opacity-10"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold mb-6">
                About Amadu Massally
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                Amadu Massally is a historian, educator, and storyteller dedicated to preserving and sharing the rich cultural heritage of the Gullah Geechee people.
              </p>
              <p className="text-white/80 leading-relaxed mb-8">
                Through meticulous research and powerful narrative, he brings to life the stories of resilience, culture, and identity that connect West Africa to the American South.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-xl ring-1 ring-white/15 transition-all font-medium"
              >
                Read Full Biography →
              </Link>
            </div>

            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/images/author2.png"
                alt="Amadu Massally"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-center mb-4 text-foreground">
            Latest Insights
          </h2>
          <p className="text-center text-foreground/70 text-lg mb-16 max-w-3xl mx-auto">
            Explore articles and reflections on Gullah Geechee history, culture, and heritage
          </p>

          <div className="text-center">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A1A4F] hover:bg-[#0B205E] rounded-xl text-white font-medium transition-colors shadow-lg"
            >
              Visit the Blog →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
