import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import products from "../data/products.js";

function HomePage() {
  const navigate = useNavigate();
  return (
    <section>
      <section className="app-wrapper">
        <AppHeader />
      </section>
      <section className="product-list" aria-label="Product list">
        {products.map((product) => {
          return (
            <article className="product" key={product.id}>
              <section className="product-preview" aria-label="Product preview">
                <img
                  src="https://via.placeholder.com/250/250"
                  alt="some product"
                  width="250"
                  height="250"
                />
              </section>
              <section className="product-detail" aria-label="Product details">
                <h1>Product name: {product.name} </h1>
                <h2>Product price: {product.price}</h2>
                <p>Product description: {product.description} </p>
                <section
                  className="product-actions"
                  aria-label="Product actions"
                >
                  <button
                    className="view-button"
                    onClick={() => navigate(`/product/view/${product.id}`)}
                  >
                    View
                  </button>
                </section>
              </section>
            </article>
          );
        })}
      </section>
    </section>
  );
}

export default HomePage;
