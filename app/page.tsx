export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">PriceCompare API</h1>
          <p className="mt-1 text-sm text-gray-600">Global Price Comparison Service</p>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
            Compare Prices Across<br />
            <span className="text-indigo-600">Global Marketplaces</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            GTIN-based price comparison API that aggregates data from Amazon, eBay,
            and major e-commerce platforms worldwide.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">GTIN Search</h3>
            <p className="text-gray-600">
              Search products by UPC, EAN, or any GTIN format across multiple platforms.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Real-time Prices</h3>
            <p className="text-gray-600">
              Get up-to-date pricing information from Amazon, eBay, and more.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="text-xl font-bold mb-2">Affiliate Links</h3>
            <p className="text-gray-600">
              Built-in affiliate link generation for monetization opportunities.
            </p>
          </div>
        </div>

        {/* Quick Start */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h3 className="text-2xl font-bold mb-4">Quick Start</h3>
          <div className="bg-gray-900 rounded-md p-4 overflow-x-auto">
            <code className="text-green-400 text-sm">
              curl https://api.pricecompare.com/v1/search?gtin=0885909950805
            </code>
          </div>
          <p className="mt-4 text-gray-600">
            Returns price comparisons across all supported marketplaces.
          </p>
        </div>

        {/* API Endpoints */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6">API Endpoints</h3>

          <div className="space-y-4">
            <div className="border-l-4 border-indigo-500 pl-4">
              <code className="text-sm font-mono text-gray-800">
                GET /api/v1/price/search?gtin=&#123;GTIN&#125;
              </code>
              <p className="text-gray-600 mt-1">Search products by GTIN across all marketplaces</p>
            </div>

            <div className="border-l-4 border-indigo-500 pl-4">
              <code className="text-sm font-mono text-gray-800">
                GET /api/v1/price/product/&#123;asin&#125;
              </code>
              <p className="text-gray-600 mt-1">Get specific product details by ASIN (Amazon)</p>
            </div>
          </div>
        </div>

        {/* Response Example */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h3 className="text-2xl font-bold mb-4">Response Example</h3>
          <div className="bg-gray-900 rounded-md p-4 overflow-x-auto">
            <pre className="text-green-400 text-sm">
{`{
  "gtin": "0885909950805",
  "marketplaces": {
    "amazon": {
      "available": true,
      "products": [
        {
          "asin": "B08N5WRWNW",
          "title": "Apple AirPods Max",
          "price": 549.00,
          "currency": "USD",
          "url": "https://amazon.com/dp/B08N5WRWNW?tag=..."
        }
      ]
    }
  },
  "summary": {
    "lowestPrice": 549.00,
    "highestPrice": 549.00
  }
}`}
            </pre>
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6">Supported Platforms</h3>
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <div className="text-3xl mb-2">🛒</div>
              <p className="font-semibold">Amazon</p>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🏪</div>
              <p className="font-semibold">eBay</p>
              <span className="text-xs text-gray-500">(Coming Soon)</span>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🛍️</div>
              <p className="font-semibold">Walmart</p>
              <span className="text-xs text-gray-500">(Coming Soon)</span>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">📦</div>
              <p className="font-semibold">AliExpress</p>
              <span className="text-xs text-gray-500">(Coming Soon)</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-indigo-600 rounded-lg shadow-md p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-xl mb-8 opacity-90">
            Sign up for free and start comparing prices across global marketplaces.
          </p>
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Get API Access
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 border-t">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">
            © 2025 PriceCompare API. All rights reserved.
          </p>
          <p className="text-center text-sm text-gray-500 mt-2">
            Powered by Amazon Product Advertising API and affiliate programs.
          </p>
        </div>
      </footer>
    </div>
  );
}