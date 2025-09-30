export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Gradient Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-700/20 via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg" />
            <span className="text-xl font-bold">PriceCompare</span>
          </div>
          <button className="px-6 py-2 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-gray-300">Now Live</span>
          </div>

          <h1 className="text-7xl font-extrabold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight">
            Global Price Comparison<br />
            Made Simple
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            GTIN-based price comparison API. Aggregate data from Amazon, eBay,
            and major marketplaces with a single request.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
              Start Building
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold hover:bg-white/10 transition backdrop-blur-sm">
              View Docs
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <div className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition backdrop-blur-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-gray-400">
              Sub-second response times. Query multiple marketplaces in parallel with optimized caching.
            </p>
          </div>

          <div className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition backdrop-blur-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Global Coverage</h3>
            <p className="text-gray-400">
              Amazon, eBay, Walmart, AliExpress. Access prices from major marketplaces worldwide.
            </p>
          </div>

          <div className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition backdrop-blur-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <span className="text-2xl">💎</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Affiliate Ready</h3>
            <p className="text-gray-400">
              Monetize instantly. All responses include affiliate links with your tracking ID.
            </p>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-20 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">One API Call. All Prices.</h3>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
          </div>
          <div className="bg-black/50 rounded-xl p-6 font-mono text-sm overflow-x-auto border border-white/5">
            <div className="flex gap-3">
              <div className="text-gray-500">1</div>
              <div>
                <span className="text-purple-400">curl</span>{" "}
                <span className="text-blue-400">https://api.pricecompare.com/v1/search</span>
                <span className="text-gray-400">?</span>
                <span className="text-green-400">gtin</span>
                <span className="text-white">=</span>
                <span className="text-yellow-400">0885909950805</span>
              </div>
            </div>
          </div>
        </div>

        {/* Response Example */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-20 backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-6">Response Structure</h3>
          <div className="bg-black/50 rounded-xl p-6 font-mono text-xs overflow-x-auto border border-white/5">
            <pre className="text-gray-300">
<span className="text-white">{'{'}</span>
  <span className="text-blue-400">"gtin"</span>: <span className="text-yellow-400">"0885909950805"</span>,
  <span className="text-blue-400">"marketplaces"</span>: <span className="text-white">{'{'}</span>
    <span className="text-blue-400">"amazon"</span>: <span className="text-white">{'{'}</span>
      <span className="text-blue-400">"available"</span>: <span className="text-green-400">true</span>,
      <span className="text-blue-400">"products"</span>: [
        <span className="text-white">{'{'}</span>
          <span className="text-blue-400">"asin"</span>: <span className="text-yellow-400">"B08N5WRWNW"</span>,
          <span className="text-blue-400">"title"</span>: <span className="text-yellow-400">"Apple AirPods Max"</span>,
          <span className="text-blue-400">"price"</span>: <span className="text-purple-400">549.00</span>,
          <span className="text-blue-400">"url"</span>: <span className="text-yellow-400">"https://amazon.com/..."</span>
        <span className="text-white">{'}'}</span>
      ]
    <span className="text-white">{'}'}</span>
  <span className="text-white">{'}'}</span>,
  <span className="text-blue-400">"summary"</span>: <span className="text-white">{'{'}</span>
    <span className="text-blue-400">"lowestPrice"</span>: <span className="text-purple-400">549.00</span>
  <span className="text-white">{'}'}</span>
<span className="text-white">{'}'}</span>
            </pre>
          </div>
        </div>

        {/* Platforms */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm hover:bg-white/10 transition">
            <div className="text-4xl mb-3">🛒</div>
            <div className="font-semibold">Amazon</div>
            <div className="text-xs text-green-400 mt-1">Live</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl mb-3 opacity-50">🏪</div>
            <div className="font-semibold text-gray-400">eBay</div>
            <div className="text-xs text-gray-500 mt-1">Q2 2025</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl mb-3 opacity-50">🛍️</div>
            <div className="font-semibold text-gray-400">Walmart</div>
            <div className="text-xs text-gray-500 mt-1">Q2 2025</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl mb-3 opacity-50">📦</div>
            <div className="font-semibold text-gray-400">AliExpress</div>
            <div className="text-xs text-gray-500 mt-1">Q3 2025</div>
          </div>
        </div>

        {/* CTA */}
        <div className="relative bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-white/10 rounded-2xl p-12 text-center backdrop-blur-sm overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5" />
          <div className="relative">
            <h3 className="text-4xl font-bold mb-4">Start Building Today</h3>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Get instant access to our API. Free tier includes 1,000 requests per month.
            </p>
            <button className="px-10 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition">
              Get API Key →
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 PriceCompare API. Built with ♥ for developers.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Powered by Amazon, eBay, and affiliate networks worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}