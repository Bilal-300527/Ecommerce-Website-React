import { useCart } from "../context/cartContext";
import "../css/product.css";

function Products() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Nike Air Shoes",
      category: "Footwear",
      price: 120,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 80,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    },
    {
      id: 3,
      name: "Smart Watch",
      category: "Accessories",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    },
    {
      id: 4,
      name: "Travel Backpack",
      category: "Bags",
      price: 65,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    },
    {
      id: 5,
      name: "Classic Sunglasses",
      category: "Fashion",
      price: 45,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    },
    {
      id: 6,
      name: "Digital Camera",
      category: "Electronics",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    },
    {
      id: 7,
      name: "Leather Handbag",
      category: "Bags",
      price: 95,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    },
    {
      id: 8,
      name: "Running Sneakers",
      category: "Footwear",
      price: 110,
      image:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
    },
    {
      id: 9,
      name: "Premium Perfume",
      category: "Beauty",
      price: 75,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    },
    {
      id: 10,
      name: "Gaming Headset",
      category: "Electronics",
      price: 90,
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    },
    {
      id: 11,
      name: "Modern Chair",
      category: "Home",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
    },
    {
      id: 12,
      name: "Stylish Wrist Watch",
      category: "Accessories",
      price: 135,
      image:
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    },
    {
      id: 13,
      name: "Casual T-Shirt",
      category: "Fashion",
      price: 35,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    },
    {
      id: 14,
      name: "Portable Speaker",
      category: "Electronics",
      price: 70,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    },
    {
      id: 15,
      name: "Sports Backpack",
      category: "Bags",
      price: 55,
      image:
        "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600",
    },
  ];

  return (
    <section className="product-section" id="products">
      {/* HEADING */}
      <div className="product-heading">
        <span className="heading-tag">OUR COLLECTION</span>

        <h1>
          Explore Our <span>Products</span>
        </h1>

        <p>
          Discover premium products at amazing prices. Find everything you need
          in one place.
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="product-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            {/* IMAGE */}
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-category">{product.category}</span>
            </div>

            {/* PRODUCT INFO */}
            <div className="product-info">
              <h3>{product.name}</h3>

              <div className="product-bottom">
                <h4>${product.price}</h4>

                <span className="product-label">In Stock</span>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                + Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
