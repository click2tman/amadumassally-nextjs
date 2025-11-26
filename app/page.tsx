import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden isolate">
        <Image
          src="/images/author3.png"
          alt="Historic shoreline representing Gullah Geechee heritage"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex h-full items-center justify-center mt-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-white/95 font-sans text-sm sm:text-base md:text-lg tracking-[0.2em] uppercase">
              Amadu Massally
            </h1>
            <div className="mt-2 h-[2px] w-24 sm:w-32 md:w-40 mx-auto bg-white/80 rounded-full"></div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs sm:text-sm text-white/90 backdrop-blur">
    
              A living archive of memory & rhythm
            </div>
            <h2 className="mt-8 text-white font-display leading-tight text-[clamp(2rem,6vw,4rem)]">
              From Hush to Rhythm
            </h2>
            <p className="mt-3 text-white/90 font-display italic text-[clamp(1rem,3vw,1.8rem)]">
              The Gullah Geechee Trilogy
            </p>
            <p className="mt-5 text-white/90 text-[clamp(0.95rem,2.4vw,1.125rem)] font-sans">
              Three books. One covenant of memory.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/books"
                className="group inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-6 py-3 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Explore the Trilogy
                <span className="ml-2 inline-block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link
                href="https://www.amazon.com/Gambozos-Storytelling-Through-Diaspora-Scavengers/dp/B0FP357D39"
                className="group inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-6 py-3 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Buy Now
                <span className="ml-2 inline-block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-6 py-3 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Subscribe
                <span className="ml-2 inline-block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trilogy Section */}
      <section className="relative w-full text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/bg3.png"
            alt="Lowcountry marshland background"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display leading-tight text-[clamp(1.6rem,3.6vw,2.5rem)] md:text-[clamp(2rem,3.4vw,2.75rem)]">
              The Gullah Geechee Trilogy is more than books—it's a covenant of history, memory, and future.
            </h2>
            <p className="mt-4 font-sans text-white/85 text-[clamp(0.98rem,2.2vw,1.125rem)]">
              Three distinct entries—one living story that braids archives, voices, and routes into a single lineage.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3">
            {/* Book 1 */}
            <article className="group relative flex flex-col items-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-5 sm:p-6">
              <div className="w-full max-w-xs">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                  <Image
                    src="/images/book1.png"
                    alt="The Gullah Geechee Saga"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                  <div className="absolute left-0 top-4 rounded-r-md bg-white/15 px-3 py-1 text-xs font-sans tracking-wide border-l-[3px] border-blue-500">
                    Coming Soon
                  </div>
                </div>
              </div>

              <div className="mt-5 w-full text-center">
                <h3 className="font-display text-[clamp(1.1rem,2.6vw,1.5rem)] leading-tight">
                  The Gullah Geechee Saga
                </h3>
                <p className="mt-1 font-display italic text-white/85 text-sm sm:text-base">
                  Through African Eyes
                </p>
                <p className="mt-3 font-sans text-sm italic text-white/70">
                  Rating coming soon
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link href="/contact">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Pre-Order / Learn More
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Subscribe
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition group-hover:ring-1 group-hover:ring-white/15"></div>
            </article>

            {/* Book 2 */}
            <article className="group relative flex flex-col items-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-5 sm:p-6">
              <div className="w-full max-w-xs">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                  <Image
                    src="/images/book2.png"
                    alt="Gambozo's Storytelling"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                </div>
              </div>

              <div className="mt-5 w-full text-center">
                <h3 className="font-display text-[clamp(1.1rem,2.6vw,1.5rem)] leading-tight">
                  Gambozo's Storytelling
                </h3>
                <p className="mt-1 font-display italic text-white/85 text-sm sm:text-base">
                  A Saga Within the Saga
                </p>
                <div className="mt-3 flex items-center justify-center gap-1 text-[1rem] leading-none">
                  <span aria-hidden="true">⭐</span>
                  <span aria-hidden="true">⭐</span>
                  <span aria-hidden="true">⭐</span>
                  <span aria-hidden="true">⭐</span>
                  <span aria-hidden="true">⭐</span>
                  <span className="sr-only">5 out of 5 stars</span>
                </div>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link href="https://www.amazon.com/Gambozos-Storytelling-Through-Diaspora-Scavengers/dp/B0FP357D39">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Buy Now
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Subscribe
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition group-hover:ring-1 group-hover:ring-white/15"></div>
            </article>

            {/* Book 3 */}
            <article className="group relative flex flex-col items-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-5 sm:p-6">
              <div className="w-full max-w-xs">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                  <Image
                    src="/images/book3.png"
                    alt="Diaspora Scavenger"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                  <div className="absolute left-0 top-4 rounded-r-md bg-white/15 px-3 py-1 text-xs font-sans tracking-wide border-l-[3px] border-blue-500">
                    Coming Soon
                  </div>
                </div>
              </div>

              <div className="mt-5 w-full text-center">
                <h3 className="font-display text-[clamp(1.1rem,2.6vw,1.5rem)] leading-tight">
                  Diaspora Scavenger
                </h3>
                <p className="mt-1 font-display italic text-white/85 text-sm sm:text-base">
                  Letters, Ledgers & Ghost Routes
                </p>
                <p className="mt-3 font-sans text-sm italic text-white/70">
                  Rating coming soon
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link href="/contact">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Pre-Order / Learn More
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0A1A4F] px-5 py-2.5 text-sm md:text-base font-medium text-white shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 transition hover:bg-[#0B205E] hover:shadow-[0_16px_38px_rgba(10,26,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
                    >
                      Subscribe
                      <span className="ml-2 -mr-1 inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  </Link>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition group-hover:ring-1 group-hover:ring-white/15"></div>
            </article>
          </div>

          {/* Covenant of Three */}
          <div className="mt-20 md:mt-24">
            <h3 className="text-center font-display leading-tight text-[clamp(1.5rem,3vw,2rem)] md:text-[clamp(1.75rem,2.8vw,2.25rem)]">
              The Covenant of Three — One Story, Three Doors
            </h3>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border-2 border-blue-500 bg-white/5 p-6 sm:p-7 text-center backdrop-blur transition hover:bg-blue-500/10 hover:-translate-y-[3px]">
                <div className="mb-3 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 7v14"></path>
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                  </svg>
                </div>
                <h4 className="font-display text-[clamp(1.05rem,2.2vw,1.25rem)]">
                  The Gullah Geechee Saga
                </h4>
                <p className="mt-2 font-sans text-white/85 text-[clamp(0.95rem,2vw,1.05rem)]">
                  The flagship—memory carried through African eyes.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-blue-500 bg-white/5 p-6 sm:p-7 text-center backdrop-blur transition hover:bg-blue-500/10 hover:-translate-y-[3px]">
                <div className="mb-3 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 19v3"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                  </svg>
                </div>
                <h4 className="font-display text-[clamp(1.05rem,2.2vw,1.25rem)]">
                  Gambozo's Storytelling
                </h4>
                <p className="mt-2 font-sans text-white/85 text-[clamp(0.95rem,2vw,1.05rem)]">
                  The oral heartbeat—where ancestors speak by firelight.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-blue-500 bg-white/5 p-6 sm:p-7 text-center backdrop-blur transition hover:bg-blue-500/10 hover:-translate-y-[3px]">
                <div className="mb-3 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </svg>
                </div>
                <h4 className="font-display text-[clamp(1.05rem,2.2vw,1.25rem)]">
                  Diaspora Scavenger
                </h4>
                <p className="mt-2 font-sans text-white/85 text-[clamp(0.95rem,2vw,1.05rem)]">
                  The forensic map—piecing ledgers into a living atlas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Movement Section */}
      <section className="relative w-full min-h-[85svh] sm:min-h-[100svh] text-white overflow-hidden">
        <Image
          src="/images/event1.png"
          alt="Hands pouring libation water into soil"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 md:py-24 space-y-10 sm:space-y-12">
          <h1 className="text-center font-display drop-shadow-sm leading-tight text-[clamp(1.9rem,6vw,3.6rem)]">
            Join the Movement
          </h1>
          <div className="mx-auto flex flex-col items-center gap-2 text-center text-white/70">
            <span className="text-[0.72rem] uppercase tracking-[0.55em] text-white/65 sm:text-xs">
              Collective Return
            </span>
            <span className="text-sm tracking-[0.3em] text-white/55 sm:text-base">
              Living Covenant
            </span>
          </div>

          <section className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] lg:rounded-[2.75rem] border border-white/12 bg-white/[0.06] shadow-[0_40px_90px_-45px_rgba(10,26,79,0.85)] backdrop-blur-md">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-white/[0.04]"></div>
            <div className="pointer-events-none absolute -top-24 right-[-10%] h-60 w-60 rounded-full bg-[#0A1A4F]/45 blur-[110px]"></div>
            <div className="pointer-events-none absolute -bottom-24 left-[-12%] h-64 w-64 rounded-full bg-white/14 blur-[95px]"></div>

            <div className="relative grid gap-8 sm:gap-10 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div className="space-y-5 sm:space-y-6 text-left font-sans text-white/90 text-[clamp(1rem,2.1vw,1.2rem)] leading-relaxed">
                <h2 className="font-display text-[clamp(1.6rem,3.8vw,2.5rem)] leading-tight text-white">
                  The river of return keeps flowing.
                </h2>
                <p>
                  From the rice fields of the Lowcountry to the riverbanks of Sierra Leone, hands reach across water and time.
                </p>
                <p>
                  This movement is more than remembrance—it is rebuilding. A covenant of descendants, scholars, and allies restoring what was scattered: land, language, and lineage.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-6 sm:gap-8 rounded-2xl sm:rounded-[2rem] border border-white/12 bg-black/35 p-5 sm:p-8">
                <div className="space-y-4 sm:space-y-5 text-white/90 text-[clamp(0.98rem,1.9vw,1.18rem)] leading-relaxed">
                  <p className="font-display text-[clamp(1.2rem,3vw,1.9rem)] text-white">
                    How do you become part of the reassembly?
                  </p>
                  <p>By listening. By learning. By lending your hands and heart.</p>
                  <p>
                    Each person who remembers, teaches, or helps another return becomes a thread in the weave.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-white/65 sm:max-w-[16rem]">
                    Gatherings, resources, and shared study to support every return.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Cultural Offerings Section */}
      <section className="relative w-full py-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/bg1.png" alt="Background" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/55"></div>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-16 md:space-y-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display leading-tight text-[clamp(1.9rem,4.6vw,3rem)] mb-3">
              Cultural Offerings Unveiled
            </h2>
            <p className="font-sans text-[clamp(1rem,2.4vw,1.2rem)] text-white/90 leading-relaxed">
              Discover a rich tapestry of services designed to empower through cultural education, fostering deeper understanding, and reinforcing community ties. Explore offerings that bridge past, present, and future with authenticity.
            </p>
          </div>

          <div className="w-full flex justify-center">
            <div className="w-full max-w-[720px]">
              <div className="group rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/10 transform-gpu will-change-transform bg-white/5">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/amadu.jpg"
                    alt="Angel Oak"
                    fill
                    className="object-cover select-none"
                    sizes="(min-width: 1280px) 720px, (min-width: 768px) 560px, 100vw"
                    quality={90}
                  />
                </div>
                <div className="backdrop-blur-md bg-white/10 border-t border-white/20 p-6 md:p-8 text-center">
                  <p className="font-sans text-[clamp(1rem,2.4vw,1.2rem)] leading-relaxed text-white/95">
                    The Angel Oak has stood for centuries, a witness tree older than the auction block. Here, under its branches, I stand as descendant and storyteller — rooted, unbroken.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h3 className="font-display text-[clamp(1.6rem,3.8vw,2.25rem)] font-bold">
              Amadu Massally
            </h3>
            <p className="font-display text-[clamp(1.05rem,2.6vw,1.35rem)] italic text-white">
              "Repairer of the breach, connector of diasporas."
            </p>
            <p className="font-sans text-[clamp(0.98rem,2.2vw,1.125rem)] leading-relaxed text-white/90">
              Amadu Massally is a cultural bridge-builder, storyteller, and community leader whose work unites the African diaspora with authenticity and care. With roots in Sierra Leone and strong relationships across the Gullah Geechee corridor, he has dedicated his life to repairing cultural fractures and reconnecting families, traditions, and histories across continents.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full font-medium shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition px-7 md:px-8 py-3 text-[clamp(0.95rem,2vw,1rem)] text-white bg-[#0A1A4F]"
            >
              Book Amadu Massally for a Keynote or Workshop
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="text-center space-y-2">
            <h3 className="font-display text-[clamp(1.8rem,3.8vw,3rem)]">Events & Speaking</h3>
            <p className="font-display text-[clamp(1.05rem,2.6vw,1.35rem)]">From Story to Stage</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="group rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/10 transform-gpu will-change-transform bg-white/5">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/images/social2.png"
                  alt="Events and Speaking 2"
                  fill
                  className="object-cover select-none"
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) 520px, 100vw"
                  quality={90}
                />
              </div>
              <div className="backdrop-blur-md bg-white/10 border-t border-white/20 p-6 text-center">
                <h3 className="font-display text-[clamp(1.25rem,2.6vw,1.6rem)] font-semibold mb-3">
                  Keynotes & Panels
                </h3>
                <p className="font-sans text-[clamp(0.98rem,2.1vw,1.1rem)] leading-relaxed text-white/90">
                  Amadu Massally is available for keynote talks, storytelling sessions, and panel discussions that weave research and lived memory into dialogue.
                </p>
              </div>
            </div>

            <div className="group rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/10 transform-gpu will-change-transform bg-white/5">
              <div className="relative aspect-[3/2]">
                <Image
                  src="/images/social3.png"
                  alt="Events and Speaking 3"
                  fill
                  className="object-cover select-none"
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) 520px, 100vw"
                  quality={90}
                />
              </div>
              <div className="backdrop-blur-md bg-white/10 border-t border-white/20 p-6 text-center">
                <h3 className="font-display text-[clamp(1.25rem,2.6vw,1.6rem)] font-semibold mb-3">
                  Cultural Gatherings
                </h3>
                <p className="font-sans text-[clamp(0.98rem,2.1vw,1.1rem)] leading-relaxed text-white/90">
                  Engage Amadu for educator workshops, festivals, or community celebrations that honor ancestral resilience through music, dance, and story.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/blogs"
              className="inline-flex items-center justify-center rounded-full font-medium shadow-[0_10px_28px_rgba(10,26,79,0.35)] ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition px-7 md:px-8 py-3 text-[clamp(0.95rem,2vw,1rem)] text-white bg-[#0A1A4F]"
            >
              Explore Articles & Blogs
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative w-full bg-cover bg-center font-sans py-16 md:py-24" style={{backgroundImage: "url('/images/author1.png')"}}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2342]/80 via-[#0A2342]/65 to-[#0A2342]/65"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center text-white flex flex-col items-center justify-center gap-6 md:gap-8 min-h-[45vh]">
          <span className="inline-block h-1.5 w-16 rounded-full bg-white/70"></span>
          <h2 className="text-3xl md:text-4xl font-display font-bold leading-snug drop-shadow-md">
            We cannot understand the Gullah Geechee if we begin the story with chains.
          </h2>
          <p className="text-base md:text-lg leading-relaxed font-sans text-white/90 max-w-3xl">
            The truth is older and deeper. This Saga is not just a book. It is a summons. Read it as testimony, as inheritance, as covenant.
          </p>
        </div>
      </section>

      {/* Keep the Covenant Alive Section */}
      <section className="relative w-full overflow-hidden font-sans">
        <div className="absolute inset-0">
          <Image
            src="/images/unity1.png"
            alt="Keep the Covenant Alive"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-[#0a1a4f]/40 to-black/20"></div>
        </div>

        <div className="relative z-10 flex items-center min-h-[70vh] px-6 md:px-20 py-12 md:py-20">
          <div className="max-w-2xl bg-black/25 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-white leading-tight drop-shadow-md">
              Keep the Covenant Alive
            </h2>
            <div className="text-white/90 mb-6 leading-relaxed text-base md:text-lg space-y-3">
              <p>
                These stories belong to all who remember that the ocean was never just a grave — it was also a road home.
              </p>
              <p>Join the movement of remembrance and reassembly.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 md:px-7 md:py-3 bg-[#0a1a4f] hover:bg-[#061033] text-white font-medium text-sm md:text-base shadow-md hover:shadow-lg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                tabIndex={0}
              >
                Subscribe to Saga Speak
              </Link>
              <Link
                href="https://www.amazon.com/Gambozos-Storytelling-Through-Diaspora-Scavengers/dp/B0FP357D39"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 md:px-7 md:py-3 bg-[#0a1a4f] hover:bg-[#061033] text-white font-medium text-sm md:text-base shadow-md hover:shadow-lg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                tabIndex={0}
              >
                Buy Now
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 md:px-7 md:py-3 bg-[#0a1a4f] hover:bg-[#061033] text-white font-medium text-sm md:text-base shadow-md hover:shadow-lg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                tabIndex={0}
              >
                Invite Amadu to Speak
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reader Invitation Section */}
      <section className="relative min-h-[70vh] w-full flex items-center justify-center text-center overflow-hidden bg-gradient-to-b from-[#0a1a4f] to-white font-sans">
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

        {/* Decorative stars */}
        <div className="absolute inset-0">
          {Array.from({ length: 40 }).map((_, i) => {
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            return (
              <span
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white"
                style={{ top: `${top}%`, left: `${left}%` }}
              />
            );
          })}
          <span
            className="absolute rounded-full bg-white/20 blur-2xl"
            style={{ width: '119px', height: '119px', top: '28%', left: '13%' }}
          />
          <span
            className="absolute rounded-full bg-white/20 blur-2xl"
            style={{ width: '109px', height: '109px', top: '86%', left: '12%' }}
          />
          <span
            className="absolute rounded-full bg-white/20 blur-2xl"
            style={{ width: '83px', height: '83px', top: '84%', left: '41%' }}
          />
        </div>

        <div className="relative z-10 w-full max-w-4xl px-6 py-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white drop-shadow-md leading-tight">
            Reader Invitation
          </h2>
          <p className="mt-6 text-lg md:text-xl text-white/90 leading-relaxed font-sans">
            This trilogy is not about books alone. It is a movement of remembrance.
            <br />
            Read as testimony, as inheritance, as covenant.
          </p>
          <h3 className="mt-10 text-2xl md:text-3xl font-display font-bold text-white">
            Keep the hush alive. Walk the rhythm forward.
          </h3>
          <form className="mt-6 flex flex-col md:flex-row items-center justify-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-72 px-4 py-2.5 rounded-full bg-white/20 text-white placeholder-white/70 border border-[#0a1a4f] outline-none focus:border-[#061033] focus:bg-white/30 transition-all duration-300 text-sm md:text-base font-sans"
              aria-label="Email address"
            />
            <button className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm md:text-base rounded-full font-medium text-white font-sans bg-[#0a1a4f] border border-[#0a1a4f] transition-all duration-300 group hover:bg-[#061033] hover:border-[#061033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
              Subscribe to Stay in Rhythm
            </button>
          </form>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/about"
              className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm md:text-base rounded-full font-medium text-white font-sans bg-[#0a1a4f] border border-[#0a1a4f] transition-all duration-300 group hover:bg-[#061033] hover:border-[#061033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Request a Lecture or Dialogue
            </Link>
            <Link
              href="/books"
              className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm md:text-base rounded-full font-medium text-white font-sans bg-[#0a1a4f] border border-[#0a1a4f] transition-all duration-300 group hover:bg-[#061033] hover:border-[#061033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Buy Now
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#0A2342] py-10 text-white md:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3">
            <span className="rounded-full bg-white/10 p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="M12 7v14"></path>
                <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
              </svg>
            </span>
            <p className="text-4xl font-bold md:text-5xl">
              <span className="tabular-nums">50</span>
            </p>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
              Stories Documented
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="rounded-full bg-white/10 p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path>
                <circle cx="12" cy="8" r="6"></circle>
              </svg>
            </span>
            <p className="text-4xl font-bold md:text-5xl">
              <span className="tabular-nums">25</span>
            </p>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
              Diaspora Collaborations
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="rounded-full bg-white/10 p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                <line x1="9" x2="9.01" y1="9" y2="9"></line>
                <line x1="15" x2="15.01" y1="9" y2="9"></line>
              </svg>
            </span>
            <p className="text-4xl font-bold md:text-5xl">
              <span className="tabular-nums">100+</span>
            </p>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
              Communities Engaged
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
