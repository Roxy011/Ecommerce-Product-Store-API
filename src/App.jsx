import { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(err => { setError(err.toString()); setLoading(false); });
  }, []);

  const categories = Array.from(new Set(products.map(p => p.category)));

  let filteredProducts = products
    .filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(p => selectedCategory === "All" || p.category === selectedCategory);
  if (sortOption === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2 text-center text-white">Product Store</h1>
      <p className='mb-6 text-center text-zinc-500'>Discover amazing products at great prices</p>
      {loading && <p>Loading products...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && (
        <>
          <FilterBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            categories={["All", ...categories]}
            selectedCategory={selectedCategory}
            setCategory={setSelectedCategory}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />
          <p className="mb-7 text-zinc-500 text-center">{`Showing ${filteredProducts.length} products`}</p>
          <ProductGrid products={filteredProducts} />
        </>
      )}
    </div>
  );
}


export default App
