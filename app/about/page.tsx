"use client";

import Image from "next/image";
import { useState } from "react";

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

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
            Amadu Massally - Repairer of the Breach, Connector of Diasporas
          </h1>
        </div>
      </section>

      {/* Portrait and Bio Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Portrait */}
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <Image
                src="/images/home-image.jpg"
                alt="Amadu Massally"
                width={264}
                height={264}
                className="rounded-full object-cover"
              />
            </div>

            {/* Bio Text */}
            <div className="flex-grow">
              <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
                Meet Amadu Massally
              </h2>
              <div className="space-y-4 text-foreground/80">
                <p className="text-lg leading-relaxed">
                  Amadu Massally is a historian, educator, and storyteller whose work bridges continents and centuries. As a descendant of the Gullah Geechee people, he has dedicated his life to preserving and sharing the rich cultural heritage that connects West Africa to the American South.
                </p>
                <p className="text-base leading-relaxed">
                  Through meticulous research and powerful narrative, Amadu brings to life the stories of resilience, culture, and identity that have been passed down through generations. His work honors the complexity, dignity, and enduring spirit of the Gullah Geechee people while creating bridges of understanding across the African diaspora.
                </p>
                <p className="text-base leading-relaxed">
                  As an educator and cultural ambassador, Amadu travels extensively, sharing insights from his research and connecting communities across the diaspora. His mission is to repair the historical breaches caused by the transatlantic slave trade and to reconnect people with their ancestral heritage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Boxes */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Historian",
                description: "Decades of research into Gullah Geechee heritage and the African diaspora"
              },
              {
                title: "Author",
                description: "Creator of the acclaimed Gullah Geechee Saga trilogy and other works"
              },
              {
                title: "Educator",
                description: "Speaker and teacher sharing knowledge across communities and continents"
              },
              {
                title: "Cultural Ambassador",
                description: "Building bridges between Africa, the Americas, and the diaspora worldwide"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
              >
                <div className="flex items-start gap-3 mb-3">
                  <svg
                    className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <h3 className="font-bold text-lg text-foreground">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section - The River of Return */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-4 text-foreground">
            The River of Return
          </h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            A journey spanning two decades, connecting past and present, Africa and America
          </p>

          <div className="space-y-8">
            {[
              {
                year: "2006",
                title: "The Awakening",
                description: "First visit to Sierra Leone, beginning a profound journey of cultural rediscovery and ancestral connection"
              },
              {
                year: "2008",
                title: "Academic Foundation",
                description: "Completed graduate studies in African History, deepening understanding of pre-colonial West African societies"
              },
              {
                year: "2010",
                title: "Community Engagement",
                description: "Began teaching Gullah Geechee history in South Carolina schools and community centers"
              },
              {
                year: "2012",
                title: "Research Expedition",
                description: "Extended research trip across West Africa, documenting oral histories and cultural practices"
              },
              {
                year: "2014",
                title: "The Priscilla Voyage",
                description: "Participated in reverse Middle Passage journey, retracing the transatlantic slave route"
              },
              {
                year: "2016",
                title: "Sierra Leone Return",
                description: "Established educational partnerships between Gullah Geechee communities and Sierra Leonean villages"
              },
              {
                year: "2018",
                title: "Writing Begins",
                description: "Started work on the Gullah Geechee Saga trilogy, transforming decades of research into narrative"
              },
              {
                year: "2019",
                title: "Heritage Preservation",
                description: "Founded initiatives to document and preserve Gullah Geechee language, traditions, and stories"
              },
              {
                year: "2020",
                title: "Before The Crossing Published",
                description: "Released the first book in the trilogy, exploring pre-colonial West African civilizations"
              },
              {
                year: "2021",
                title: "The Crossing Published",
                description: "Second book chronicles the Middle Passage and its profound impact on African peoples"
              },
              {
                year: "2022",
                title: "After The Crossing Published",
                description: "Trilogy concludes with the development of Gullah Geechee culture in the American South"
              },
              {
                year: "2023",
                title: "International Recognition",
                description: "Invited to speak at UNESCO and African Union events on cultural preservation and diaspora connections"
              },
              {
                year: "2024",
                title: "Educational Expansion",
                description: "Launched online courses and workshops reaching global audiences interested in Gullah Geechee heritage"
              },
              {
                year: "2025",
                title: "The Journey Continues",
                description: "Working on new projects including Gambozo's Storytelling and expanding diaspora education initiatives"
              }
            ].map((milestone, index) => (
              <div key={index} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="font-display text-2xl font-bold text-[#0A1A4F]">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow border-l-2 border-[#0A1A4F]/20 pl-8 pb-8">
                  <h3 className="font-bold text-xl mb-2 text-foreground">
                    {milestone.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Gullah Geechee Trilogy Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-4 text-foreground">
            The Gullah Geechee Trilogy
          </h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            An epic journey through time, connecting West Africa to the American South
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "/images/book1.png",
                title: "Before The Crossing",
                subtitle: "West African Civilizations",
                rating: 4.8,
                reviews: 124
              },
              {
                image: "/images/book2.png",
                title: "The Crossing",
                subtitle: "The Middle Passage",
                rating: 4.9,
                reviews: 156
              },
              {
                image: "/images/book3.png",
                title: "After The Crossing",
                subtitle: "Gullah Geechee Heritage",
                rating: 4.9,
                reviews: 142
              }
            ].map((book, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-96 bg-gray-100">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold mb-2 text-foreground">
                    {book.title}
                  </h3>
                  <p className="text-foreground/60 mb-4">{book.subtitle}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(book.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-foreground/60">
                      {book.rating} ({book.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-foreground/70 mb-12">
            Learn more about Amadu&apos;s work and mission
          </p>

          <div className="space-y-4">
            {[
              {
                question: "What inspired you to write the Gullah Geechee Saga trilogy?",
                answer: "The inspiration came from a deep desire to preserve and share the incredible story of my ancestors - the Gullah Geechee people. After visiting Sierra Leone in 2006 and experiencing a profound connection to my roots, I realized these stories needed to be told in a way that honored the complexity and dignity of the people who lived them. The trilogy is my way of bridging the gap between Africa and America, past and present."
              },
              {
                question: "How did you research the historical content for your books?",
                answer: "My research spanned over two decades and included academic study, extensive travel across West Africa, oral history collection from elders in both Africa and the American South, archival research, and personal participation in cultural exchanges. I've walked the routes of the slave trade, visited ancestral villages in Sierra Leone, and immersed myself in the living traditions of Gullah Geechee communities. Every detail in the trilogy is grounded in historical research and cultural authenticity."
              },
              {
                question: "What is the significance of the title 'Repairer of the Breach'?",
                answer: "The phrase 'Repairer of the Breach' comes from Isaiah 58:12 and speaks to the work of healing historical wounds and reconnecting broken links. The transatlantic slave trade created a profound breach - severing millions of Africans from their homeland, culture, and identity. My mission is to help repair that breach by reconnecting diaspora communities with their African heritage, rebuilding cultural bridges, and ensuring these stories are never forgotten."
              },
              {
                question: "How can people get involved in preserving Gullah Geechee heritage?",
                answer: "There are many ways to get involved: Read and share books about Gullah Geechee history and culture. Support Gullah Geechee-owned businesses and cultural organizations. Attend cultural events, workshops, and educational programs. Visit Gullah Geechee communities respectfully and support heritage tourism. Advocate for the preservation of Gullah Geechee land and cultural sites. Most importantly, listen to and amplify Gullah Geechee voices telling their own stories."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-lg text-foreground">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 text-foreground/60 transition-transform duration-200 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-foreground/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Quote Section */}
      <section className="py-20 px-6 bg-[#0A2342] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="font-serif italic text-2xl md:text-3xl leading-relaxed mb-6">
            &quot;We are not just telling stories of the past. We are weaving the threads that connect us across oceans and generations, creating a tapestry of memory, identity, and hope for the future.&quot;
          </blockquote>
          <p className="font-sans text-lg text-white/80">
            — Amadu Massally
          </p>
        </div>
      </section>
    </main>
  );
}
