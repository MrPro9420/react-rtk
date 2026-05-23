import "./productdetail.css";

function ProductDetails() {
  return (
    <section class="product-detail-section">
      <div class="container">
        <div class="product-detail-card">
          <div class="product-image-wrapper">
            <img
              src="https://via.placeholder.com/500x400"
              alt="Wireless Headphones"
              class="product-image"
            />
          </div>

          <div class="product-info">
            <h1 class="product-title">Wireless Headphones</h1>

            <p class="product-description">
              Experience premium sound quality with active noise cancellation,
              Bluetooth 5.0 connectivity, and up to 20 hours of battery life.
              Perfect for music lovers and professionals.
            </p>

            <p class="product-price">₹2,999</p>

            <ul class="product-features">
              <li>✔ Active Noise Cancellation</li>
              <li>✔ 20 Hours Battery Backup</li>
              <li>✔ Bluetooth 5.0</li>
              <li>✔ Built-in Microphone</li>
            </ul>

            <button class="add-to-cart-btn">Add to Cart</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
