import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white w-full border-t border-gray-200 font-sans">
      {/* Mobile Footer */}
      <div className="md:hidden max-w-7xl mx-auto px-4 py-10 space-y-6">
        <div className="space-y-3 text-center">
          <h2 className="font-display text-2xl font-bold text-[#0a1a4f] leading-snug">
            Re-rooted. Remembered. Reassembled.
          </h2>
          <p className="text-black">
            A People Dispersed. A Culture Reassembled. A Story Returned in Three Volumes. Reach Us Directly.
          </p>
          <p className="text-black italic">
            Let this be the beginning of the conversation, not the end.
          </p>
        </div>

        {/* Quick Links Accordion */}
        <details className="group rounded-lg border border-gray-200 bg-white">
          <summary className="flex w-full items-center justify-between cursor-pointer select-none list-none px-4 py-3">
            <span className="font-display text-lg text-[#0a1a4f]">Quick Links</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0a1a4f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-chevron-down transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </summary>
          <div className="px-4 pb-4">
            <ul className="mt-2 space-y-3">
              <li>
                <Link
                  href="/"
                  className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded"
                  aria-label="Home"
                >
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                  </span>
                  <span className="truncate">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Books">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"></path>
                    </svg>
                  </span>
                  <span className="truncate">Books</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Events">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>
                  </span>
                  <span className="truncate">Events</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="About">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 16v-4"></path>
                      <path d="M12 8h.01"></path>
                    </svg>
                  </span>
                  <span className="truncate">About</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Contact">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"></circle>
                      <circle cx="12" cy="10" r="3"></circle>
                      <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path>
                    </svg>
                  </span>
                  <span className="truncate">Contact</span>
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Blogs">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18h-5"></path>
                      <path d="M18 14h-8"></path>
                      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"></path>
                      <rect width="8" height="4" x="10" y="6" rx="1"></rect>
                    </svg>
                  </span>
                  <span className="truncate">Blogs</span>
                </Link>
              </li>
            </ul>
          </div>
        </details>

        {/* Contact Accordion */}
        <details className="group rounded-lg border border-gray-200 bg-white">
          <summary className="flex w-full items-center justify-between cursor-pointer select-none list-none px-4 py-3">
            <span className="font-display text-lg text-[#0a1a4f]">Contact</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a1a4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down transition-transform duration-200 group-open:rotate-180" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </summary>
          <div className="px-4 pb-4">
            <ul className="mt-2 space-y-3">
              <li>
                <a href="tel:+14696188840" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="(469) 618-8840">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
                    </svg>
                  </span>
                  <span className="truncate">(469) 618-8840</span>
                </a>
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Send a Message">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </span>
                  <span className="truncate">Send a Message</span>
                </Link>
              </li>
              <li>
                <a href="mailto:amadu.massally@gmail.com" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Connect via Email">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    </svg>
                  </span>
                  <span className="truncate">Connect via Email</span>
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/amadu.massally" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Catch us on Facebook">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </span>
                  <span className="truncate">Catch us on Facebook</span>
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@fambultik-leadingafricanhe6341" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Watch us on YouTube">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path>
                      <path d="m10 15 5-3-5-3z"></path>
                    </svg>
                  </span>
                  <span className="truncate">Watch us on YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </details>

        {/* Discover Accordion */}
        <details className="group rounded-lg border border-gray-200 bg-white">
          <summary className="flex w-full items-center justify-between cursor-pointer select-none list-none px-4 py-3">
            <span className="font-display text-lg text-[#0a1a4f]">Discover</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a1a4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down transition-transform duration-200 group-open:rotate-180" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </summary>
          <div className="px-4 pb-4">
            <ul className="mt-2 space-y-3">
              <li>
                <Link href="/" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Cultural Education">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 7v14"></path>
                      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                    </svg>
                  </span>
                  <span className="truncate">Cultural Education</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Heritage Journeys">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
                      <circle cx="12" cy="12" r="10"></circle>
                    </svg>
                  </span>
                  <span className="truncate">Heritage Journeys</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Speaking Engagements">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 19v3"></path>
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                      <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                    </svg>
                  </span>
                  <span className="truncate">Speaking Engagements</span>
                </Link>
              </li>
              <li>
                <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Diaspora Scavenger">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <span className="truncate">Diaspora Scavenger</span>
                </Link>
              </li>
            </ul>
          </div>
        </details>

        {/* Explore Accordion */}
        <details className="group rounded-lg border border-gray-200 bg-white">
          <summary className="flex w-full items-center justify-between cursor-pointer select-none list-none px-4 py-3">
            <span className="font-display text-lg text-[#0a1a4f]">Explore</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a1a4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down transition-transform duration-200 group-open:rotate-180" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </summary>
          <div className="px-4 pb-4">
            <ul className="mt-2 space-y-3">
              <li>
                <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="The Book">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 7v14"></path>
                      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                    </svg>
                  </span>
                  <span className="truncate">The Book</span>
                </Link>
              </li>
              <li>
                <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Events & Bookings">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"></path>
                      <path d="M15 5.764v15"></path>
                      <path d="M9 3.236v15"></path>
                    </svg>
                  </span>
                  <span className="truncate">Events & Bookings</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Get Involved">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <span className="truncate">Get Involved</span>
                </Link>
              </li>
              <li>
                <Link href="/echoes" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Echoes">
                  <span className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 19v3"></path>
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                      <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                    </svg>
                  </span>
                  <span className="truncate">Echoes</span>
                </Link>
              </li>
            </ul>
          </div>
        </details>
      </div>

      {/* Desktop Footer */}
      <div className="hidden md:grid max-w-7xl mx-auto px-6 py-14 lg:py-16 grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#0a1a4f] leading-snug">
            Re-rooted. Remembered. Reassembled.
          </h2>
          <p className="text-black leading-relaxed">
            A People Dispersed. A Culture Reassembled. A Story Returned in Three Volumes. Reach Us Directly.
          </p>
          <p className="text-black italic">Let this be the beginning of the conversation, not the end.</p>
        </div>

        <div className="col-span-6 lg:col-span-2">
          <h3 className="font-display text-xl font-semibold text-[#0a1a4f]">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Home">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  </svg>
                </span>
                <span className="truncate">Home</span>
              </Link>
            </li>
            <li>
              <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Books">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"></path>
                  </svg>
                </span>
                <span className="truncate">Books</span>
              </Link>
            </li>
            <li>
              <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Events">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 2v4"></path>
                    <path d="M16 2v4"></path>
                    <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                    <path d="M3 10h18"></path>
                  </svg>
                </span>
                <span className="truncate">Events</span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="About">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 16v-4"></path>
                    <path d="M12 8h.01"></path>
                  </svg>
                </span>
                <span className="truncate">About</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Contact">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="10" r="3"></circle>
                    <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path>
                  </svg>
                </span>
                <span className="truncate">Contact</span>
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Blogs">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 18h-5"></path>
                    <path d="M18 14h-8"></path>
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"></path>
                    <rect width="8" height="4" x="10" y="6" rx="1"></rect>
                  </svg>
                </span>
                <span className="truncate">Blogs</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-6 lg:col-span-2">
          <h3 className="font-display text-xl font-semibold text-[#0a1a4f]">Contact</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href="tel:+14696188840" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="(469) 618-8840">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
                  </svg>
                </span>
                <span className="truncate">(469) 618-8840</span>
              </a>
            </li>
            <li>
              <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Send a Message">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
                  </svg>
                </span>
                <span className="truncate">Send a Message</span>
              </Link>
            </li>
            <li>
              <a href="mailto:amadu.massally@gmail.com" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Connect via Email">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  </svg>
                </span>
                <span className="truncate">Connect via Email</span>
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/amadu.massally" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Catch us on Facebook">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </span>
                <span className="truncate">Catch us on Facebook</span>
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@fambultik-leadingafricanhe6341" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Watch us on YouTube">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path>
                    <path d="m10 15 5-3-5-3z"></path>
                  </svg>
                </span>
                <span className="truncate">Watch us on YouTube</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-6 lg:col-span-2">
          <h3 className="font-display text-xl font-semibold text-[#0a1a4f]">Discover</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Cultural Education">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 7v14"></path>
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                  </svg>
                </span>
                <span className="truncate">Cultural Education</span>
              </Link>
            </li>
            <li>
              <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Heritage Journeys">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </svg>
                </span>
                <span className="truncate">Heritage Journeys</span>
              </Link>
            </li>
            <li>
              <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Speaking Engagements">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 19v3"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                  </svg>
                </span>
                <span className="truncate">Speaking Engagements</span>
              </Link>
            </li>
            <li>
              <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Diaspora Scavenger">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                </span>
                <span className="truncate">Diaspora Scavenger</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-6 lg:col-span-2">
          <h3 className="font-display text-xl font-semibold text-[#0a1a4f]">Explore</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/books" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="The Book">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 7v14"></path>
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                  </svg>
                </span>
                <span className="truncate">The Book</span>
              </Link>
            </li>
            <li>
              <Link href="/events" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Events & Bookings">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"></path>
                    <path d="M15 5.764v15"></path>
                    <path d="M9 3.236v15"></path>
                  </svg>
                </span>
                <span className="truncate">Events & Bookings</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Get Involved">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                  </svg>
                </span>
                <span className="truncate">Get Involved</span>
              </Link>
            </li>
            <li>
              <Link href="/echoes" className="flex items-center gap-2 text-black transition-colors duration-200 hover:text-[#0a1a4f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1a4f]/30 rounded" aria-label="Echoes">
                <span className="shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 19v3"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <rect x="9" y="2" width="6" height="13" rx="3"></rect>
                  </svg>
                </span>
                <span className="truncate">Echoes</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <div className="order-2 md:order-1 mt-2 md:mt-0 text-center md:text-left">
            © 2025 Fambul Tik | Return Table Press
          </div>
          <div className="order-1 md:order-2 text-center md:text-right">
            Design and Development by <span className="text-[#0a1a4f] font-medium">Techivance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
