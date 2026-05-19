export default function NomadPeaksWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-center px-6"
        style={{
          backgroundImage:
            "url('/mnt/data/a_website_homepage_screenshot_landing_page_for_a.png')",
        }}
      >
        <div className="bg-black/70 backdrop-blur-sm p-8 rounded-3xl max-w-3xl border border-yellow-500/30 shadow-2xl">
          <h1 className="text-6xl font-extrabold tracking-wide mb-4">
            NOMAD PEAKS
          </h1>
          <p className="text-xl text-gray-200 mb-6">
            Camping Rentals & Adventure Experiences in Kashmir
          </p>
          <a
            href="https://wa.me/916006646918"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 hover:bg-green-600 transition px-8 py-3 rounded-2xl text-lg font-semibold shadow-lg"
          >
            Book on WhatsApp
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 bg-zinc-900">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">About Us</h2>
          <p className="text-gray-300 text-lg leading-8">
            Nomad Peaks offers premium camping rentals, mountain adventures,
            bonfires, trekking experiences, and unforgettable nights under the
            stars across the beautiful valleys of Kashmir.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-8 bg-black">
        <h2 className="text-4xl font-bold text-center mb-14">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-zinc-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Tent Rentals</h3>
            <p className="text-gray-400">
              Comfortable premium camping tents for solo travelers, couples,
              and groups.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Mountain Camping</h3>
            <p className="text-gray-400">
              Explore breathtaking mountain locations with guided camping
              experiences.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold mb-4">Bonfire Nights</h3>
            <p className="text-gray-400">
              Enjoy music, bonfires, Kashmiri food, and unforgettable evenings
              in nature.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-8 bg-zinc-900">
        <h2 className="text-4xl font-bold text-center mb-4">Our Premium Tent</h2>
        <p className="text-center text-gray-400 mb-12 text-lg">
          Spacious Decathlon camping tent available for rental in Kashmir.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="bg-zinc-800 rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/mnt/data/IMG_20260322_154247.jpg"
              className="rounded-t-3xl h-80 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">Decathlon 4–6 Person Tent</h3>
              <p className="text-gray-300 mb-2">✔ Two-room premium camping tent</p>
              <p className="text-gray-300 mb-2">✔ Weight: 6.97 KG</p>
              <p className="text-gray-300 mb-4">✔ Spacious for families & groups</p>
              <p className="text-orange-400 text-2xl font-bold">₹400 / Day</p>
            </div>
          </div>
          <div className="bg-zinc-800 rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/mnt/data/IMG_20260322_154531.jpg"
              className="rounded-t-3xl h-80 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">Camping Gas Stove with Windsheild</h3>
              <p className="text-gray-300 mb-2">✔ Portable & lightweight</p>
              <p className="text-gray-300 mb-2">✔ Windshield for better cooking</p>
              <p className="text-gray-300 mb-4">✔ Perfect for outdoor camping trips</p>
              <p className="text-green-400 text-2xl font-bold">₹50 / Day</p>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop"
            className="rounded-3xl h-72 w-full object-cover"
          />
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-8 bg-black text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="text-gray-300 mb-3">📍 Kulgam District, Kashmir</p>
        <p className="text-gray-300 mb-3">📞 +91 6006646918</p>
        <a
          href="https://wa.me/916006646918"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-2xl text-white font-semibold shadow-lg"
        >
          Chat on WhatsApp
        </a>
        <p className="text-gray-300">✉️ studywork439@gmail.com</p>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-6 text-center text-gray-500 text-sm">
        © 2026 Nomad Peaks. All rights reserved.
      </footer>
    </div>
  );
}
