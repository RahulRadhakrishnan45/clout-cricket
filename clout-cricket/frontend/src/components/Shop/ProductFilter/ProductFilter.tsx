import { useState } from 'react'
import './ProductFilter.css'

interface ProductFilterProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
    selectedBrand: string;
    setSelectedBrand: (value: string) => void;
    sortBy: string;
    setSortBy: (value: string) => void;
    categories: string[];
    brands: string[];
    clearFilters: () => void;
}

const ProductFilter = ({
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    sortBy,
    setSortBy,
    categories,
    brands,
    clearFilters
}: ProductFilterProps) => {

    const [categoryOpen, setCategoryOpen] = useState(false);
    const [brandOpen, setBrandOpen] = useState(false);

    return (
        <>
            {/* Search and Sort Toolbar */}
            <div className="product-filter-toolbar">

                <div className="product-search">

                    <span className="search-icon">
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </span>

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {searchQuery && (
                        <button
                            type="button"
                            className="clear-search"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}

                </div>

                <div className="product-sort">

                    <label htmlFor="sort-products">Sort by:</label>

                    <select
                        id="sort-products"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>

                </div>

            </div>

            {/* Filter Sidebar */}
            <aside className="product-filter-sidebar">

                <div className="product-filter-heading">

                    <h3>Filters</h3>

                    <button
                        type="button"
                        onClick={clearFilters}
                    >
                        Clear All
                    </button>

                </div>

                {/* Category Filter */}
                <div className={`product-filter-group ${categoryOpen ? 'is-open' : ''}`}>

                    <button
                        type="button"
                        className="filter-group-heading"
                        onClick={() => setCategoryOpen(!categoryOpen)}
                        aria-expanded={categoryOpen}
                    >
                        <span>Categories</span>

                        <i className="fa-solid fa-chevron-down"></i>
                    </button>

                    <div className="filter-group-options">

                        {categories.map(category => (
                            <label
                                key={category}
                                className="filter-option"
                            >
                                <input
                                    type="radio"
                                    name="category"
                                    checked={selectedCategory === category}
                                    onChange={() => setSelectedCategory(category)}
                                />

                                <span>{category}</span>

                            </label>
                        ))}

                    </div>

                </div>

                {/* Brand Filter */}
                <div className={`product-filter-group ${brandOpen ? 'is-open' : ''}`}>

                    <button
                        type="button"
                        className="filter-group-heading"
                        onClick={() => setBrandOpen(!brandOpen)}
                        aria-expanded={brandOpen}
                    >
                        <span>Brands</span>

                        <i className="fa-solid fa-chevron-down"></i>
                    </button>

                    <div className="filter-group-options">

                        {brands.map(brand => (
                            <label
                                key={brand}
                                className="filter-option"
                            >
                                <input
                                    type="radio"
                                    name="brand"
                                    checked={selectedBrand === brand}
                                    onChange={() => setSelectedBrand(brand)}
                                />

                                <span>{brand}</span>

                            </label>
                        ))}

                    </div>

                </div>

            </aside>
        </>
    )
}

export default ProductFilter