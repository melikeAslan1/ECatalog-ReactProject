import { useProducts } from "../contexts/ProductContext";
import ProductList from "../components/ProductList";
import { useState } from "react";

function ProductsPage() {
  const { products } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // 🏷 Benzersiz kategorileri çıkar
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  // 🔍 + 🏷 Filtreleme
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container-custom py-8">

      {/* Başlık */}
      <div className="mb-10">
        <span className="text-green-600 font-medium uppercase text-sm tracking-wider">
          E-Ticaret
        </span>

        <h1 className="text-4xl font-bold text-slate-800 mt-2">
          Ürün Kataloğu
        </h1>

        <p className="text-gray-500 mt-2">
          Tüm ürünleri buradan inceleyebilir ve detaylarına ulaşabilirsiniz.
        </p>
      </div>

      {/* 🔍 + 🏷 Filtre Alanı */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">

        {/* Arama */}
        <input
          type="text"
          placeholder="Ürün adına göre ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input flex-1"
        />

        {/* Kategori Dropdown */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="input w-full sm:w-48"
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category === "all" ? "Tüm Kategoriler" : category}
            </option>
          ))}
        </select>

      </div>

      {/* Liste */}
      {filteredProducts.length > 0 ? (
        <ProductList products={filteredProducts} />
      ) : (
        <p className="text-gray-500 text-center mt-10">
          Filtreye uygun ürün bulunamadı.
        </p>
      )}

    </div>
  );
}

export default ProductsPage;
