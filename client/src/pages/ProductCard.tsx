import { FaPlus } from "react-icons/fa6";

type ProductProps = {
  productId: string;
  photo: string;
  name: string;
  price: number;
  stock: boolean;
  handler: () => void;
};

const tempData = "fasdfasfadf";

const ProductCard = ({
  productId,
  photo,
  name,
  price,
  stock,
  handler,
}: ProductProps) => {
  return (
    <div className="product-card">
      <img src={`${photo}`} alt={name} />
      <p>{name}</p>
      <span>₹{price}</span>
      <div>
        <button onClick={() => handler()}>
          <FaPlus />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
