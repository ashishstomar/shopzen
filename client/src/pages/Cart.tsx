import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FcHighPriority } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItemComponent from "../components/CartItem";
import {
  addToCart,
  applyDiscount,
  calculatePrice,
  removeCartItem,
} from "../redux/reducer/cartReducer";
import { cartReducerInitialState } from "../types/reducer-types";
import { CartItem } from "../types/types";
import axios from "axios";
import { server } from "../redux/store";

const Cart = () => {
  const { cartItems, subtotal, tax, total, shippingCharges, discount } =
    useSelector(
      (state: { cartReducer: cartReducerInitialState }) => state.cartReducer
    );

  const dispatch = useDispatch();

  const [couponCode, setCouponCode] = useState<string>("");
  const [isValidCode, setIsValidCode] = useState<boolean>(false);

  const incrementHandler = (cartItem: CartItem) => {
    if (cartItem.quantity >= cartItem.stock) return;
    dispatch(addToCart({ ...cartItem, quantity: cartItem.quantity + 1 }));
  };

  const decrementHandler = (cartItem: CartItem) => {
    if (cartItem.quantity <= 1) return;
    dispatch(addToCart({ ...cartItem, quantity: cartItem.quantity - 1 }));
  };

  const deleteHandler = (productId: string) => {
    dispatch(removeCartItem(productId));
    toast.success("Product deleted from cart");
  };

  useEffect(() => {
    const { token, cancel } = axios.CancelToken.source();
    const timeOutID = setTimeout(() => {
      axios
        .get(`${server}/api/v1/payment/discount?coupon=${couponCode}`, {
          cancelToken: token,
        })
        .then((res) => {
          dispatch(applyDiscount(res.data.discount));
          setIsValidCode(true);
          dispatch(calculatePrice());
        })
        .catch(() => {
          dispatch(applyDiscount(0));
          setIsValidCode(false);
          dispatch(calculatePrice());
        });
    }, 1000);

    return () => {
      clearTimeout(timeOutID);
      cancel();
      setIsValidCode(false);
    };
  }, [couponCode]);

  useEffect(() => {
    dispatch(calculatePrice());
  }, [cartItems]);

  return (
    <div className="cart">
      <main>
        {cartItems.length > 0 ? (
          cartItems.map((item, i) => (
            <CartItemComponent
              key={i}
              cartItem={item}
              incrementHandler={incrementHandler}
              decrementHandler={decrementHandler}
              deleteHandler={deleteHandler}
            />
          ))
        ) : (
          <h1>Empty cart</h1>
        )}
      </main>
      {cartItems.length > 0 && (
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

          <Link to="/shipping">Checkout</Link>
        </aside>
      )}
    </div>
  );
};

export default Cart;
