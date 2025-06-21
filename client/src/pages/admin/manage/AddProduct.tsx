import { useSelector } from "react-redux";
import Sidebar from "../../../components/admin/Sidebar";
import { useState, ChangeEvent, FormEvent } from "react";
import { userReducerInitialState } from "../../../types/reducer-types";
import { useCreateProductsMutation } from "../../../redux/api/productAPI";
import { responseToast } from "../../../utils/features";
import { useNavigate } from "react-router-dom";

const Addproduct = () => {
  const { user } = useSelector(
    (state: { userReducer: userReducerInitialState }) => state.userReducer
  );

  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<number>();
  const [stock, setStock] = useState<number>();
  const [photo, setPhoto] = useState<File>();
  const [photoPrev, setPhotoPrev] = useState<string>();
  const [category, setCategory] = useState<string>("");

  const [createProduct] = useCreateProductsMutation();
  const navigate = useNavigate();

  const handleImagechange = (e: ChangeEvent<HTMLInputElement>) => {
    const file: File | undefined = e.target.files?.[0];

    const reader: FileReader = new FileReader();

    if (file) {
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        if (typeof reader.result === "string") setPhotoPrev(reader.result);
        setPhoto(file);
      };
    }
  };

  const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !price || !stock || !photo || !category) return;

    const formData = new FormData();

    formData.set("name", name);
    formData.set("price", price.toString());
    formData.set("stock", stock.toString());
    formData.set("photo", photo);
    formData.set("category", category);

    const res = await createProduct({ id: user?._id!, formData });

    responseToast(res, navigate, "/admin/products");
  };

  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="product-management">
        <article>
          <form onSubmit={submitHandler}>
            <h2>New Product Listing</h2>
            <div>
              <label>Name</label>
              <input
                required
                type="text"
                placeholder="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label>Price</label>
              <input
                required
                type="number"
                placeholder="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>
            <div>
              <label>Stock</label>
              <input
                required
                type="number"
                placeholder="0"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
              />
            </div>
            <div>
              <label>Category</label>
              <input
                required
                type="text"
                placeholder="e.g smartphone, camera "
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div>
              <label>Photo</label>
              <input
                required
                type="file"
                onChange={(e) => handleImagechange(e)}
              />
            </div>
            {photo && <img src={photoPrev} alt="New Photo" />}
            <button type="submit">Add Product</button>
          </form>
        </article>
      </main>
    </div>
  );
};

export default Addproduct;
