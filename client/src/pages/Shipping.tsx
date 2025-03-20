import { ChangeEvent, useState } from "react";
import { BiArrowBack } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

const Shipping = () => {
  const navigate = useNavigate();
  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    state: "",
    country: "",
    pin: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setShippingInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="shipping">
      <button className="back-btn" onClick={() => navigate("/cart")}>
        <BiArrowBack />
      </button>

      <form>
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
          name="pin"
          value={shippingInfo.pin}
          onChange={(e) => handleChange(e)}
        />
        <button type="submit">PAY NOW</button>
      </form>
    </div>
  );
};

export default Shipping;
