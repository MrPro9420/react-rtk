import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../redux/slice";
import { useEffect } from "react";
import { fetchProduct } from "../redux/productSlice";

function Product() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProduct());
  }, []);

  const products = useSelector((state) => state.product.items);
  const cartSelector = useSelector((state) => state.cart.items);
  // console.log(cartSelector, products);

  return (
    <div className="grid">
      {products.length &&
        products.map((item) => (
          <div className="product-card" key={item.id}>
            <img className="product-image" src={item.thumbnail} />
            <div className="content">
              <div className="product-title">{item.title}</div>
              <div className="brand">{item.brand || item.category}</div>
              <div className="product-price">${item.price}</div>
              <div className="rating">{item.rating}</div>
            </div>

            {cartSelector.some((cartItem) => cartItem.id === item.id) ? (
              <button
                className="remove-to-cart-btn"
                onClick={() => {
                  dispatch(removeItem(item));
                }}
              >
                Remove from Cart
              </button>
            ) : (
              <button
                className="add-to-cart-btn"
                onClick={() => dispatch(addItem(item))}
              >
                Add To Cart
              </button>
            )}
          </div>
        ))}
    </div>
  );
}

export default Product;
