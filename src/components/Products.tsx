import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface Product {
  id: string;
  name: string;
  category: string;
  image_url: string;
  description_en: string;
}

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 12;

  const categories = [
    'All',
    'Sofas',
    'Side Chairs',
    'Armchairs',
    'Sideboards',
    'Outdoor Lounge Beds',
    'Sofa Sets & Sectionals',
    'Designer Dining Sets',
    'TV Consoles',
    'Bedside Cabinets',
    'Dining Sets',
    'Side Tables',
    'Coffee Table',
    'Dinning Tables',
    'Bed Frames'
  ];

  const categoryRows = [
    categories.slice(0, 6),
    categories.slice(6, 10),
    categories.slice(10)
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setProducts(data || []);
      setFilteredProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  if (loading) {
    return (
      <section id="products" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center">
            <p className="text-stone-600">Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Crafted for Your Home
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Furniture made with intention, built to serve, comfort, and accompany your daily life.
          </p>
        </div>

        <div className="mb-12">
          {categoryRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-wrap gap-3 mb-4 justify-center">
              {row.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-stone-800 text-white shadow-lg'
                      : 'bg-white text-stone-800 border border-stone-300 hover:border-stone-800 hover:shadow-md'
                  }`}
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  {category}
                </button>
              ))}
            </div>
          ))}
        </div>

        {paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-72 overflow-hidden bg-stone-200">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800';
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-3">
                      <span
                        className="inline-block text-sm text-stone-600 bg-stone-100 px-3 py-1 rounded-full mb-2"
                        style={{ fontFamily: "'Radley', serif" }}
                      >
                        {product.category}
                      </span>
                    </div>
                    <h3
                      className="text-xl text-stone-800 mb-3 line-clamp-2"
                      style={{ fontFamily: "'DM Serif Text', serif" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="text-stone-600 leading-relaxed line-clamp-3"
                      style={{ fontFamily: "'Radley', serif" }}
                    >
                      {product.description_en}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-stone-800 text-white font-medium transition-all duration-300 disabled:bg-stone-400 disabled:cursor-not-allowed hover:bg-stone-900"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  <ChevronLeft size={20} />
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-full font-medium transition-all duration-300 ${
                        currentPage === page
                          ? 'bg-stone-800 text-white'
                          : 'bg-white text-stone-800 border border-stone-300 hover:border-stone-800'
                      }`}
                      style={{ fontFamily: "'Radley', serif" }}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-stone-800 text-white font-medium transition-all duration-300 disabled:bg-stone-400 disabled:cursor-not-allowed hover:bg-stone-900"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Next
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p
              className="text-stone-600 text-lg"
              style={{ fontFamily: "'Radley', serif" }}
            >
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;
