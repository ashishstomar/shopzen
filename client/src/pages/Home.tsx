import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Skeleton } from "../components/Loading";
import { useLatestProductsQuery } from "../redux/api/productAPI";
import ProductCard from "./ProductCard";

const Home = () => {
  const { data, isError, isLoading } = useLatestProductsQuery("");

  const addToCartHandler = () => {};

  if (isError) toast.error("Error: Cannot Fetch Products");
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
        {isLoading ? (
          <Skeleton width="75vw" />
        ) : (
          data?.products.map((item) => (
            <ProductCard
              key={item._id}
              productId={item._id}
              name={item.name}
              price={item.price}
              stock={item.stock}
              handler={addToCartHandler}
              photo={item.photo}
            />
          ))
        )}
      </main>
    </div>
  );
};

export default Home;
