import axios from "axios";
import { ChangeEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiArrowBack } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveShippingInfo } from "../redux/reducer/cartReducer";
import { server, StoreState } from "../redux/store";

const Shipping = () => {
  const { cartItems, total } = useSelector(
    (state: StoreState) => state.cartReducer
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setShippingInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitHandler = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch(saveShippingInfo(shippingInfo));

    try {
      const { data } = await axios.post(
        `${server}/api/v1/payment/create`,
        {
          amount: total,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      navigate("/checkout", {
        state: data.clientSecret,
      });
    } catch (error) {
      toast.error("Something Went wrong!");
    }
  };

  useEffect(() => {
    if (cartItems.length <= 0) return navigate("/cart");
  }, [cartItems]);

  return (
    <div className="shipping">
      <button className="back-btn" onClick={() => navigate("/cart")}>
        <BiArrowBack />
      </button>

      <form onSubmit={submitHandler}>
        <h1>Shipping Address</h1>
        <input
          placeholder="Address"
          name="address"
          required
          value={shippingInfo.address}
          onChange={(e) => handleChange(e)}
        />
        <input
          placeholder="City"
          required
          name="city"
          value={shippingInfo.city}
          onChange={(e) => handleChange(e)}
        />
        <input
          placeholder="State"
          required
          name="state"
          value={shippingInfo.state}
          onChange={(e) => handleChange(e)}
        />
        <select
          name="country"
          required
          value={shippingInfo.country}
          onChange={(e) => handleChange(e)}
        >
          <option value="">Choose Country</option>
          <option value="india">India</option>
          <option value="Malaysia">Malaysia</option>
          <option value="Nepal">Nepal</option>
          <option value="Bhutan">Bhutan</option>
          <option value="Singapore">Singapore</option>
        </select>
        <input
          placeholder="Pin Code"
          required
          name="pinCode"
          value={shippingInfo.pinCode}
          onChange={(e) => handleChange(e)}
        />
        <button type="submit">PAY NOW</button>
      </form>
    </div>
  );
};

export default Shipping;
