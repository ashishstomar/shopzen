import { useEffect, useState } from "react";
import { FcHighPriority } from "react-icons/fc";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const cartItems = [
  {
    photo:
      "https://inventstore.in/wp-content/uploads/2024/03/MacBook_Air_13_in_M3_Midnight_PDP_Image_Position_1__en-IN-scaled.webp",
    _id: "adsdsddasdsad",
    name: "Macbook Air",
    price: 89990,
    stock: 10,
    quantity: 4,
  },
];
const subtotal = 4000;
const tax = Math.round(subtotal * 0.18);
const discount = (subtotal + tax) * 0.05;
const shippingCharges = 199;
const total = subtotal + tax + shippingCharges;

const Cart = () => {
  const [couponCode, setCouponCode] = useState<string>("");
  const [isValidCode, setIsValidCode] = useState<boolean>(false);

  useEffect(() => {
    const timeOutID = setTimeout(() => {
      if (Math.random() > 0.5) setIsValidCode(true);
      else setIsValidCode(false);
    }, 1000);

    return () => {
      clearTimeout(timeOutID);
      setIsValidCode(false);
    };
  }, [couponCode]);
  return (
    <div className="cart">
      <main>
        {cartItems.length > 0 ? (
          cartItems.map((item, i) => <CartItem key={i} cartItem={item} />)
        ) : (
          <h1>Empty cart</h1>
        )}
      </main>
      <aside>
        <p>Subtotal: ₹{subtotal}</p>
        <p>Shipping Charges: ₹{shippingCharges}</p>
        <p>Tax: ₹{tax}</p>
        <p>
          Discount:
          <em className="green">₹{discount} </em>
        </p>
        <p>
          <b>Total: ₹{total}</b>
        </p>
        <input
          type="text"
          value={couponCode}
          placeholder="Coupon"
          onChange={(e) => setCouponCode(e.target.value)}
        />

        {couponCode &&
          (isValidCode ? (
            <span className="green">
              ₹{discount} off using <code>{couponCode}</code>
            </span>
          ) : (
            <span className="red">
              <FcHighPriority />
              Coupon code is invalid!
            </span>
          ))}

        {cartItems.length > 0 && <Link to="/shipping">Checkout</Link>}
      </aside>
    </div>
  );
};

export default Cart;
