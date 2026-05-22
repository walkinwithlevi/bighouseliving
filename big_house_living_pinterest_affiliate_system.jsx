export default function BigHouseLivingLandingPage() {
  const products = [
    {
      title: 'Luxury Vanity Mirror',
      category: 'Beauty',
      description: 'Expensive-looking glam setup without the luxury price tag.',
      image:
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      link: '#',
    },
    {
      title: 'Soft Girl Bedroom Decor',
      category: 'Home Aesthetic',
      description: 'Pinterest-worthy decor pieces that make your room look high-end.',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
      link: '#',
    },
    {
      title: 'Rich Girl Self-Care Kit',
      category: 'Self Care',
      description: 'Small luxuries that instantly upgrade your routine.',
      image:
        'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop',
      link: '#',
    },
  ];

  const pinterestIdeas = [
    'Amazon Finds That Look Expensive',
    'Luxury Bedroom Glow-Up',
    'Soft Girl Morning Routine',
    'Beauty Products Worth the Hype',
    'Rich Mom Energy Essentials',
    'Affordable Home Upgrades',
  ];

  return (
    <div className="min-h-screen bg-[#f8f5f2] text-gray-900">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10" />

        <img
          src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury Home"
          className="h-[85vh] w-full object-cover"
        />

        <div className="absolute inset-0 z-20 flex items-center justify-center px-6">
          <div className="max-w-4xl text-center text-white">
            <p className="tracking-[0.4em] uppercase text-sm mb-4">
              BIG HOUSE LIVING
            </p>

            <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
              It’s Not Just a House.
              <br />
              It’s a Lifestyle.
            </h1>

            <p className="text-lg md:text-2xl opacity-90 max-w-2xl mx-auto mb-8">
              Luxury-inspired beauty, home finds, and self-care favorites curated
              for women building the life they deserve.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href="#shop"
                className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-medium hover:scale-105 transition"
              >
                Shop the Finds
              </a>

              <a
                href="#pins"
                className="border border-white px-8 py-4 rounded-2xl text-lg hover:bg-white hover:text-black transition"
              >
                Pinterest Inspiration
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-6 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center px-6">
          <div>
            <p className="text-2xl font-semibold">Luxury</p>
            <p className="text-sm text-gray-500">Without the insane price</p>
          </div>

          <div>
            <p className="text-2xl font-semibold">Beauty</p>
            <p className="text-sm text-gray-500">Pinterest-worthy favorites</p>
          </div>

          <div>
            <p className="text-2xl font-semibold">Home</p>
            <p className="text-sm text-gray-500">Aesthetic upgrades</p>
          </div>

          <div>
            <p className="text-2xl font-semibold">Self-Care</p>
            <p className="text-sm text-gray-500">Main character energy</p>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="shop" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-3">
            Featured Finds
          </p>

          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Shop The Lifestyle
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Curated products that help you create a luxury lifestyle aesthetic on
            any budget.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm uppercase tracking-wider text-gray-400 mb-2">
                  {product.category}
                </p>

                <h3 className="text-2xl font-medium mb-3">
                  {product.title}
                </h3>

                <p className="text-gray-600 mb-6">
                  {product.description}
                </p>

                <a
                  href={product.link}
                  className="inline-block bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition"
                >
                  Shop Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EMAIL SECTION */}
      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">
            Freebie Funnel
          </p>

          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Get Weekly Luxury Finds
          </h2>

          <p className="text-lg opacity-80 mb-10 max-w-2xl mx-auto">
            Start building your audience now. Eventually this becomes your email
            list for affiliate offers, digital products, and brand deals.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-2xl text-black"
            />

            <button className="bg-white text-black px-8 py-4 rounded-2xl font-medium hover:scale-105 transition">
              Join The List
            </button>
          </div>
        </div>
      </section>

      {/* PINTEREST STRATEGY SECTION */}
      <section id="pins" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-3">
            Pinterest Strategy
          </p>

          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Content That Gets Clicks
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Use searchable Pinterest titles and connect them to themed landing
            pages like this one.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pinterestIdeas.map((idea, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">📌</div>
              <h3 className="text-2xl font-medium mb-3">{idea}</h3>
              <p className="text-gray-600">
                Create 5–10 pins around this exact keyword phrase and link them
                back to your landing page.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO USE THIS */}
      <section className="bg-[#efe9e2] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Your Fastest Path To Results
            </h2>

            <p className="text-lg text-gray-700">
              Don’t overthink it. Focus on consistency and volume.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-md">
              <h3 className="text-2xl mb-4 font-medium">Week 1</h3>

              <ul className="space-y-3 text-gray-700">
                <li>• Create Pinterest account</li>
                <li>• Apply for Amazon Associates</li>
                <li>• Make 1 landing page</li>
                <li>• Add 10 affiliate products</li>
                <li>• Create 20 Pinterest pins</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md">
              <h3 className="text-2xl mb-4 font-medium">Month 1</h3>

              <ul className="space-y-3 text-gray-700">
                <li>• Post 3–10 pins daily</li>
                <li>• Track which pins get clicks</li>
                <li>• Double down on winning topics</li>
                <li>• Start collecting emails</li>
                <li>• Add beauty + home affiliate programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12 px-6 text-center">
        <h2 className="text-3xl font-light mb-4">Big House Living</h2>

        <p className="opacity-70 max-w-2xl mx-auto mb-6">
          Luxury-inspired lifestyle content for women building a bigger future.
        </p>

        <p className="text-sm opacity-50">
          This site contains affiliate links. We may earn commissions from
          qualifying purchases.
        </p>
      </footer>
    </div>
  );
}
