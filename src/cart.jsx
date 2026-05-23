import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItem, removeItem } from "./redux/slice";
import { useNavigate } from "react-router";
import jsPDF from "jspdf";

function CartList() {
  const cartSelector = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();
  //   console.log(cartSelector);
  const [cartItems, setcartItems] = useState(
    cartSelector.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    })),
  );
  useEffect(() => {
    setcartItems(cartSelector);
  }, [cartSelector]);
  const manageQuantity = (id, quantity) => {
    const quant = parseInt(quantity) >= 1 ? parseInt(quantity) : 1;

    const cartTempItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: quant } : item,
    );

    setcartItems(cartTempItems);
  };
  const navigate = useNavigate();

  const downloadReceipt = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Order Summary", 20, 20);

    let yPosition = 40;

    cartItems.forEach((item, index) => {
      doc.setFontSize(12);

      doc.text(`${index + 1}. ${item.title}`, 20, yPosition);

      doc.text(`Brand: ${item.brand}`, 30, yPosition + 10);

      doc.text(`Quantity: ${item.quantity || 1}`, 30, yPosition + 20);

      doc.text(
        `Price: $${(item.price * (item.quantity || 1)).toFixed(2)}`,
        30,
        yPosition + 30,
      );

      yPosition += 50;
    });

    const totalAmount = cartItems
      .reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
      .toFixed(2);

    doc.setFontSize(14);
    doc.text(`Total Amount: $${totalAmount}`, 20, yPosition + 10);

    doc.save("cart-order.pdf");
  };

  const handlePlaceOrder = () => {
    if (!cartItems.length)
      return alert("Add item to cart before Placing order!!!");
    downloadReceipt();
    localStorage.clear();
    dispatch(clearItem());
    alert("Order Placed");
    navigate("/");
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your cart items : </h2>
        <span>{cartItems.length} items</span>
      </div>

      {cartItems.length > 0
        ? cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.thumbnail}></img>
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>{item.brand}</p>
              </div>

              <div className="item-action">
                <input
                  type="number"
                  placeholder="Quantity"
                  onChange={(e) => manageQuantity(item.id, e.target.value)}
                  min={1}
                  max={10}
                  value={item.quantity ? item.quantity : 1}
                />
                <span className="item-price">
                  $
                  {(item.quantity
                    ? item.price * item.quantity
                    : item.price
                  ).toFixed(2)}
                </span>
                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="remove-to-cart-btn"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        : null}
      <div className="total-Price">
        Total : ${" "}
        {cartItems
          .reduce(
            (sum, item) =>
              item.quantity
                ? sum + item.price * item.quantity
                : sum + item.price,
            0,
          )
          .toFixed(2)}
      </div>

      <button
        onClick={() => handlePlaceOrder()}
        className="add-to-cart-btn"
        style={{ marginTop: 50 }}
      >
        Pleace Order
      </button>
    </div>
  );
}

export default CartList;
