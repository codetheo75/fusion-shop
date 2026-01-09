import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';
import './Shop.css';

const Shop = () => {
    const [products] = useState(productsData);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('featured');

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products
        .filter(product => {
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return 0;
            }
        });

    return (
        <>
            <Navbar />
            <div className="shop-container">
                {/* Hero Section */}
                <section className="shop-hero">
                    <div className="hero-content animate-fadeInUp">
                        <h1 className="hero-title">Discover Amazing Products</h1>
                        <p className="hero-subtitle">Find everything you need in one place</p>
                    </div>
                </section>

                {/* Filters */}
                <section className="shop-filters">
                    <div className="filter-search">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="filter-categories">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="filter-sort">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                        </select>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="shop-products">
                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => (
                                <Link key={product.id} to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                                    <ProductCard product={product} />
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="no-products">
                            <p>No products found</p>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
};

export default Shop;
