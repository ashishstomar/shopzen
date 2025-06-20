import { useState } from "react";
import ProductCard from "./ProductCard";
import { useCategoriesQuery } from "../redux/api/productAPI";
import { CustomError } from "../types/api-types";
import toast from "react-hot-toast";

//sample mock Data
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
  stock: number;
};

const arr: DataType[] = [
  {
    photo: img1,
    _id: "adsdsddasdsad",
    name: "Macbook Air",
    price: 89990,
    stock: 433,
  },
  {
    _id: "adsdsdadsdasdsad",
    photo: img2,
    name: "iPad 10th Gen",
    price: 32990,
    stock: 535,
  },
  {
    _id: "adsdsddagssdsad",
    photo: img3,
    name: "Meta Quest 3",
    price: 39990,
    stock: 3554,
  },
  {
    _id: "adsdsddyksasdsad",
    photo: img4,
    name: "Nintendo Switch",
    price: 29990,
    stock: 534,
  },
];

const Search = () => {
  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
    isError,
    error,
  } = useCategoriesQuery("");

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [category, setCategory] = useState("");

  const [page, setPage] = useState(1);

  const addToCartHandler = () => {
    console.log("ada");
  };

  const isNextPage = page < 5;
  const isPrevPage = page > 1;

  if (isError) {
    const err = error as CustomError;
    toast.error(err.data.message);
  }

  return (
    <div className="product-search">
      <aside>
        <h2>Filters</h2>
        <div>
          <h4>Sort</h4>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="asc">Price (Low to High)</option>
            <option value="desc">Price (High to Low)</option>
          </select>
        </div>
        <div>
          <h4>Max Price: {maxPrice || ""}</h4>
          <input
            type="range"
            min={100}
            max={100000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          ></input>
        </div>
        <div>
          <h4>Category</h4>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">ALL</option>
            {!categoriesLoading &&
              categoriesResponse?.categories.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
          </select>
        </div>
      </aside>
      <main>
        <h1>Products</h1>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="product-search-list">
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
        </div>
        <article>
          <button
            disabled={!isPrevPage}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            Prev
          </button>
          <span>
            {page} of {5}
          </span>
          <button
            disabled={!isNextPage}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </article>
      </main>
    </div>
  );
};

export default Search;
