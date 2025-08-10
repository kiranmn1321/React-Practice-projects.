import { useContext } from "react";
import { CartContext } from "./Context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  if (cart.length === 0) {
    return <p className="mt-4"> 🛒 Your cart is empty.</p>;
  }

  return (
    <div className="mt-4">
      <h3>Your Cart </h3>
      <ul className="list-group">
        {cart.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {item.title} - ${item.price}
            <button
              className="btn btn-sm btn-danger"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
