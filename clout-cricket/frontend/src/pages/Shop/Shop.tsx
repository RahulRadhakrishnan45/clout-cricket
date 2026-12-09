import ProductCard from "../../components/Shop/ProductCard/ProductCard";
import "./Shop.css";
import type { Product } from "../../types/product.types";
import ProductFilter from "../../components/Shop/ProductFilter/ProductFilter";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const products: Product[] = [
  {
    _id: "1",
    name: "Professional Cricket Bat",
    price: 4500,
    image: "/images/shop/Bat.webp",
    category: "Cricket Bats",
    brand: "ss",
  },
  {
    _id: "2",
    name: "Premium Cricket Gloves",
    price: 1800,
    image: "/images/shop/glove.webp",
    category: "Gloves",
    brand: "gm",
  },
  {
    _id: "3",
    name: "Professional Cricket Bat",
    price: 15000,
    image: "/images/shop/Bat1.jpeg",
    category: "Cricket Bats",
    brand: "ss",
  },
  {
    _id: "4",
    name: "Premium Cricket Bat",
    price: 19000,
    image: "/images/shop/Bat2.jpeg",
    category: "Cricket Bats",
    brand: "dsc",
  },
  {
    _id: "5",
    name: "Cricket Bat",
    price: 12000,
    image: "/images/shop/Bat3.jpeg",
    category: "Cricket Bats",
    brand: "versant",
  },
];

const Shop = () => {

  const [selectedBrand, setSelectedBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  const categories = ["All", ...new Set(products.map((product) => product.category)),];
  const brands = ["All", ...new Set(products.map((product) => product.brand))];


  const selectedCategory = categoryFromURL ? categories.find((category) => category.toLowerCase().replace(/\s+/g, '-') === categoryFromURL): "All";

  const handleCategoryChange = (category: string) => {
    const updatedParams = new URLSearchParams(searchParams);

    if (category === "All") {
        updatedParams.delete("category");
        } else {
        updatedParams.set("category", category.toLowerCase().replace(/\s+/g, '-'));
        }

        setSearchParams(updatedParams);
    };

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesBrand =
      selectedBrand === "All" || product.brand === selectedBrand;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesBrand && matchesSearch;
  });

  if (sortBy === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  const clearFilters = () => {
    setSearchParams({});
    setSelectedBrand("All");
    setSearchQuery("");
    setSortBy("default");
  };

  return (
    <main className="shop-page">
      <div className="page-container">
        {/* Shop Header */}
        <section className="shop-header">
          <span className="shop-eyebrow">THE CLOUT COLLECTION</span>

          <h1>Shop Cricket Essentials</h1>

          <p>
            Explore our collection of carefully selected cricket equipment and
            accessories.
          </p>
        </section>

        {/* Shop Content */}
        <section className="shop-content">
          <ProductFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategoryChange}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            sortBy={sortBy}
            setSortBy={setSortBy}
            categories={categories}
            brands={brands}
            clearFilters={clearFilters}
          />

          <div className="shop-products">
            <div className="products-heading">
              <p>
                Showing <strong>{filteredProducts.length}</strong> products
              </p>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="products-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="no-products">
                    <i className="fa-solid fa-box-open"></i>

                    <h2>No Products Found</h2>

                    <p>
                        Sorry, we couldn't find any products matching your selection.
                    </p>

                    <button onClick={clearFilters}>
                        Clear Filters
                    </button>
                </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Shop;
