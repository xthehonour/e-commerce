import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function HomePage() {
  return (
    <section className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 md:p-12">
        <p className="uppercase tracking-[0.2em] text-xs">New Collection</p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">Modern essentials for your daily style</h1>
        <p className="mt-3 text-blue-100 max-w-2xl">
          Figma tasarımındaki modern e-commerce hissini yansıtan, sade ve hızlı alışveriş akışı.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
