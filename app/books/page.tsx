import Image from "next/image";
import Link from "next/link";

export default function Books() {
  return (
    <main className="bg-white text-black font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center text-center py-20 md:py-24">
        <Image
          src="/images/author3.png"
          alt="Hero background"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            <span className="relative inline-block group">
              <span className="transition-all duration-300 group-hover:tracking-wide">
                The Gullah Geechee Trilogy
              </span>
              <span className="pointer-events-none absolute left-0 -bottom-1 h-[2px] w-0 bg-[#0A2342] transition-all duration-300 group-hover:w-full" />
            </span>
          </h1>
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 text-white/95 px-3.5 py-1 text-[0.9rem] md:text-base shadow-sm backdrop-blur-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-white/90" />
              Three books. One covenant of memory.
            </span>
          </div>
          <p className="text-white/90 text-base md:text-lg leading-relaxed">
            A living archive that carries the story of land, language, and legacy from Africa to the Lowcountry and back again.
          </p>
        </div>
      </section>

      {/* Books Section */}
      <section className="max-w-7xl mx-auto py-20 md:py-28 px-6 space-y-32 md:space-y-40">
        {/* Book 1: The Gullah Geechee Saga */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Book Cover */}
          <div className="relative group">
            <div className="relative aspect-[7/10] max-w-md mx-auto">
              <Image
                src="/images/book1-v2.png"
                alt="The Gullah Geechee Saga: Through African Eyes"
                fill
                className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {/* Coming Soon Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl rotate-3 border-2 border-blue-400">
                Coming Soon
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 leading-tight">
                The Gullah Geechee Saga: Through African Eyes
              </h2>
              <p className="text-xl md:text-2xl text-slate-700 italic mb-6 leading-relaxed">
                Where rivers remember and the ocean echoes in tongues.
              </p>
            </div>

            <div className="space-y-4 text-lg md:text-xl text-slate-700 leading-relaxed">
              <p>
                This flagship volume reframes the origins of Gullah Geechee culture through the eyes of Africa itself.
              </p>
              <p>
                It traces the brilliance, not the bondage from the Rice Coast to the Carolina Lowcountry revealing how a dispersed people reassembled their world through language, land, and faith.
              </p>
            </div>

            {/* Pre-order Box */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border-2 border-slate-200 rounded-3xl p-8 md:p-10 space-y-6 shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                Pre-Order Information
              </h3>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                Be the first to know when this book launches. Subscribe to receive release updates and exclusive early access.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base md:text-lg font-bold bg-[#0A2342] text-white hover:bg-[#0B205E] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Get Notified
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base md:text-lg font-bold border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300"
                >
                  Subscribe
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Book 2: Gambozo's Storytelling - REVERSED LAYOUT */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Book Cover - Order 2 on mobile, 2 on desktop */}
          <div className="relative group order-1 md:order-2">
            <div className="relative aspect-[7/10] max-w-md mx-auto">
              <Image
                src="/images/book2-v2.png"
                alt="Gambozo's Storytelling — A Saga Within the Saga"
                fill
                className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {/* Available Now Badge with pulse */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-green-600 to-emerald-600 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl rotate-3 border-2 border-green-400 animate-pulse">
                Available Now
              </div>
            </div>
          </div>

          {/* Content - Order 1 on mobile, 1 on desktop */}
          <div className="space-y-6 md:space-y-8 order-2 md:order-1">
            <div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-2 leading-tight">
                Gambozo&apos;s Storytelling
              </h2>
              <p className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                A Saga Within the Saga
              </p>
              <p className="text-xl md:text-2xl text-slate-700 italic leading-relaxed">
                The fire that carried memory through the hush.
              </p>
            </div>

            <div className="space-y-4 text-lg md:text-xl text-slate-700 leading-relaxed">
              <p>
                Told through the voice of the griot Gambozo, this volume brings oral history to life.
              </p>
              <p>
                It is the heartbeat within the larger Saga a tapestry of ancestral voices, children&apos;s laughter, and whispered songs that outlived the auction block.
              </p>
            </div>

            {/* Purchase Box - Featured Styling */}
            <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 border-3 border-green-600 rounded-3xl p-8 md:p-10 space-y-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="bg-green-600 rounded-full p-2.5 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">Available for Purchase</h3>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-5xl md:text-6xl font-bold text-slate-900">$24.99</span>
                <span className="text-lg md:text-xl text-slate-700 font-medium">Paperback</span>
              </div>

              <div className="space-y-4 pt-2">
                <a
                  href="https://www.amazon.com/Gambozos-Storytelling-Through-Diaspora-Scavengers/dp/B0FP357D39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-3 rounded-full px-8 py-5 text-lg md:text-xl font-bold bg-[#FF9900] text-[#131921] hover:bg-[#FFB84D] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.73-2.594 1.273-4.052 1.628-1.458.357-2.916.535-4.376.535-3.166 0-6.166-.763-9-2.29-.582-.3-1.597-.87-3.046-1.713-.213-.124-.32-.26-.32-.41 0-.046.014-.09.043-.13zm8.003-5.463c.092-.372.23-.796.416-1.27.185-.476.425-1.06.717-1.753.293-.693.579-1.286.86-1.78.28-.493.547-.828.798-.998.252-.17.508-.253.77-.253.234 0 .44.06.618.182.18.12.362.328.545.62.184.294.346.68.488 1.16.14.48.21.977.21 1.49 0 .596-.064 1.178-.19 1.745-.13.567-.29 1.042-.48 1.423-.19.382-.407.677-.65.887-.243.21-.49.314-.742.314-.234 0-.44-.06-.618-.182-.18-.12-.362-.328-.545-.62-.184-.294-.346-.68-.488-1.16-.14-.48-.21-.977-.21-1.49 0-.596.064-1.178.19-1.745z"/>
                  </svg>
                  Buy on Amazon
                </a>

                <Link
                  href="/contact?book=gambozo"
                  className="w-full inline-flex items-center justify-center gap-3 rounded-full px-8 py-5 text-lg md:text-xl font-bold bg-[#0A2342] text-white hover:bg-[#0B205E] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Get Signed Copy
                </Link>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2">
                <svg className="w-5 h-5 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                </svg>
                <p className="text-base md:text-lg text-slate-700 font-medium">
                  Signed copies ship directly from the author via Stripe/PayPal
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Book 3: Diaspora Scavenger */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Book Cover */}
          <div className="relative group">
            <div className="relative aspect-[7/10] max-w-md mx-auto">
              <Image
                src="/images/book3-v2.png"
                alt="Diaspora Scavenger — Coming Soon"
                fill
                className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {/* Coming Soon Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl rotate-3 border-2 border-blue-400">
                Coming Soon
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-2 leading-tight">
                Diaspora Scavenger
              </h2>
              <p className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                Letters, Ledgers &amp; Ghost Routes
              </p>
              <p className="text-xl md:text-2xl text-slate-700 italic leading-relaxed">
                Mapping the unseen threads of the trade
              </p>
            </div>

            <div className="space-y-4 text-lg md:text-xl text-slate-700 leading-relaxed">
              <p>
                Part investigative history, part act of re-memory, <em>Diaspora Scavenger</em> uncovers the paper trail of the transatlantic slave trade ships, merchants, and families entangled in its wake.
              </p>
              <p>
                It turns ledgers into testimony and archives into living maps of return.
              </p>
            </div>

            {/* Pre-order Box */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border-2 border-slate-200 rounded-3xl p-8 md:p-10 space-y-6 shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                Pre-Order Information
              </h3>
              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                Be the first to know when this book launches. Subscribe to receive release updates and exclusive early access.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base md:text-lg font-bold bg-[#0A2342] text-white hover:bg-[#0B205E] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Get Notified
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base md:text-lg font-bold border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300"
                >
                  Subscribe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section className="relative py-20 md:py-24">
        <Image
          src="/images/bg3.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative max-w-6xl mx-auto px-6 space-y-16 md:space-y-20">
          {/* About the Author */}
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="text-white space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">About the Author</h2>
              <h3 className="text-2xl font-semibold">Amadu Massally</h3>
              <p className="text-lg text-white/90 italic">
                Amadu Massally on ancestral soil, retracing the routes between Sierra Leone and the Lowcountry.
              </p>
              <p className="text-lg text-white/95 leading-relaxed">
                Amadu Massally is a cultural bridge-builder and storyteller whose work reconnects Sierra Leone and the Gullah Geechee Corridor through memory, scholarship, and lived experience. His trilogy transforms history into testimony inviting readers, educators, and descendants to join in the work of repair.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold bg-white text-[#0A2342] hover:bg-slate-100 transition-colors shadow-lg mt-2"
              >
                Read Full Bio →
              </Link>
            </div>

            <div className="rounded-2xl p-3 bg-white/10 backdrop-blur-md border border-white/25 w-full max-w-sm mx-auto md:mx-0">
              <div className="relative w-full h-[320px] md:h-[360px] overflow-hidden rounded-xl">
                <Image
                  src="/images/author2.png"
                  alt="Amadu Massally"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
            </div>
          </div>

          {/* For Everyone Who Believes */}
          <div className="text-center text-white max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              For Everyone Who Believes Memory Still Has Work To Do
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
              {[
                "Descendants & Heritage Seekers",
                "Educators & Cultural Scholars",
                "Faith & Ancestral Communities",
                "Students of African Diaspora History",
                "Keepers of Land, Memory, and Legacy",
                "Cultural Institutions & Change-Makers"
              ].map((audience, index) => (
                <div
                  key={index}
                  className="rounded-xl p-6 text-white/95 bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/20 transition"
                >
                  <p className="text-base md:text-lg font-medium leading-relaxed">{audience}</p>
                </div>
              ))}
            </div>

            <p className="text-lg md:text-xl text-white/95 leading-relaxed pt-4">
              Each book speaks to a different part of the diaspora journey from rupture to reassembly, from hush to rhythm.
            </p>
          </div>
        </div>
      </section>

      {/* Praise Section */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
            Praise for the Saga
          </h2>
          <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
            Readers and scholars across the diaspora are praising this transformative work
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-10 text-left hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl md:text-2xl font-medium text-slate-800 mb-4 leading-relaxed">
                &quot;This book doesn&apos;t just speak — it listens.&quot;
              </p>
              <p className="text-slate-600 font-medium">— Reader from Charleston, SC</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-10 text-left hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl md:text-2xl font-medium text-slate-800 mb-4 leading-relaxed">
                &quot;As a Gullah descendant, I didn&apos;t just read this book. I walked inside it.&quot;
              </p>
              <p className="text-slate-600 font-medium">— Reader from St. Helena Island</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0A2342] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Three Books. One Living Covenant.
          </h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Together, these works form a single arc of remembrance carrying the story full circle from Africa to the Americas and back again. They are not just books, but portals living witnesses that call us to remember, re-root, and rebuild.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="https://www.amazon.com/Gambozos-Storytelling-Through-Diaspora-Scavengers/dp/B0FP357D39"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold bg-white text-[#0A2342] hover:bg-slate-100 transition-colors shadow-lg"
            >
              Buy on Amazon
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold border-2 border-white text-white hover:bg-white hover:text-[#0A2342] transition-colors"
            >
              Get Signed Copy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
