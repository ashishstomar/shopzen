import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const img1 =
  "https://inventstore.in/wp-content/uploads/2024/03/MacBook_Air_13_in_M3_Midnight_PDP_Image_Position_1__en-IN-scaled.webp";
const img2 = "https://m.media-amazon.com/images/I/61uA2UVnYWL.jpg";
const img3 =
  "https://images-cdn.ubuy.co.in/66bee7bd7e1afa063e0f9a8e-meta-quest-3-128gb-bahnbrechende.jpg";
const img4 =
  "https://5.imimg.com/data5/SELLER/Default/2022/5/UI/CQ/WT/145965620/nintendo-switch-lite-blue-console-500x500.jpeg";

type DataType = {
  photo: string;
  _id: string;
  name: string;
  price: number;
  stock: boolean;
};

const arr: DataType[] = [
  {
    photo: img1,
    _id: "adsdsddasdsad",
    name: "Macbook Air",
    price: 89990,
    stock: true,
  },
  {
    _id: "adsdsdadsdasdsad",
    photo: img2,
    name: "iPad 10th Gen",
    price: 32990,
    stock: true,
  },
  {
    _id: "adsdsddagssdsad",
    photo: img3,
    name: "Meta Quest 3",
    price: 39990,
    stock: true,
  },
  {
    _id: "adsdsddyksasdsad",
    photo: img4,
    name: "Nintendo Switch",
    price: 29990,
    stock: true,
  },
];

const addToCartHandler = () => {
  console.log("ada");
};
const Home = () => {
  return (
    <div className="home">
      <section>
        <video autoPlay muted id="myVideo">
          <source
            src="https://www.apple.com/105/media/us/macbook-air/2025/0833fe28-c438-4dc4-8edc-e39ef30df5f9/anim/performance-hero/medium_2x.mp4"
            type="video/mp4"
          />
        </video>
      </section>
      <h1>
        Latest Products
        <Link to="/search" className="find-more">
          More
        </Link>
      </h1>
      <main>
        {arr.map((item) => (
          <ProductCard
            key={item._id}
            productId={item._id}
            name={item.name}
            price={item.price}
            stock={item.stock}
            handler={addToCartHandler}
            photo={item.photo}
          />
        ))}
      </main>
    </div>
  );
};

export default Home;
