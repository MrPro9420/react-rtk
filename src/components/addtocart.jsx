import { useSelector } from "react-redux";
import { Link } from "react-router";

function AddtoCart() {
  const selector = useSelector((state) => state.cart.items);
  // console.log(selector);
  return (
    <>
      {/* {console.log(selector.value)} */}
      <Link to={"/cart"} className="cart">
        <span className="cart-icon">🛒</span>

        <span className="cart-count">{selector.length || 0}</span>
      </Link>
    </>
  );
}

export default AddtoCart;
