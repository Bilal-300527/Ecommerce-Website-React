import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import "../css/hero.css";

function Hero() {
  return (
    <section className="hero-section">
      {/* LEFT CONTENT */}
      <div className="hero-content">
        <span className="hero-tag">✨ WELCOME TO MYSTORE</span>

        <h1>
          Discover Your
          <br />
          <span>Perfect Style</span>
        </h1>

        <p>
          Explore our exclusive collection of premium products. Find the best
          fashion, accessories and electronics at amazing prices.
        </p>

        <div className="hero-buttons">
          <a href="#products" className="shop-btn">
            Shop Now
            <ArrowRight size={19} />
          </a>

          <Link to="/products" className="explore-btn">
            <ShoppingBag size={19} />
            Explore Products
          </Link>
        </div>

        {/* STATS */}
        <div className="hero-stats">
          <div>
            <h3>15+</h3>
            <span>Products</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Quality</span>
          </div>

          <div>
            <h3>24/7</h3>
            <span>Support</span>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-image">
        <div className="hero-image-bg"></div>

        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
          alt="Modern shopping collection"
        />

        <div className="hero-floating-card">
          <div className="floating-icon">
            <ShoppingBag size={22} />
          </div>

          <div>
            <h4>Premium Collection</h4>
            <span>Explore the latest trends</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
