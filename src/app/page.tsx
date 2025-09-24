'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-600 mb-4">
          Welcome to ChainHub ⛓️
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Premium quality chains for fashion, utility, and industrial use.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          ChainHub is your one-stop destination for stylish jewelry chains, heavy-duty industrial chains, and everyday utility chains. We combine durability with design to deliver products that not only last — but also look great.
        </p>
      </section>

      {/* Featured Chains */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-yellow-500 mb-8">
          Our Best-Selling Chains
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">Gold-Plated Chains</h3>
            <p className="text-gray-700 text-sm">
              Elegant and stylish chains for men and women — perfect for any occasion.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">Steel Utility Chains</h3>
            <p className="text-gray-700 text-sm">
              Strong and reliable — ideal for securing items and daily use.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">Heavy-Duty Industrial</h3>
            <p className="text-gray-700 text-sm">
              Built for strength and endurance — for warehouses and machinery.
            </p>
          </div>
        </div>
      </section>

      {/* About the Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-yellow-600">
          About ChainHub
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Founded in 2020, ChainHub aims to deliver premium quality chains to both individual buyers and businesses. Whether you need chains for fashion, home, or industrial use — we provide reliable, affordable, and stylish solutions. Our products are crafted with care and tested for performance to ensure long-term satisfaction.
        </p>
      </section>
    </main>
  );
};

export default HomePage;