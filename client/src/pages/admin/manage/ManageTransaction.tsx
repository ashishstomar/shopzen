import { FaTrash } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../../components/admin/Sidebar";
import { Skeleton } from "../../../components/Loading";
import { OrderItemType } from "../../../models/types";
import {
  useDeleteOrderMutation,
  useOrderInfoQuery,
  useUpdateOrderMutation,
} from "../../../redux/api/orderAPI";
import { server } from "../../../redux/store";
import { userReducerInitialState } from "../../../types/reducer-types";
import { Order } from "../../../types/types";
import { responseToast } from "../../../utils/features";

const defaultData: Order = {
  shippingInfo: {
    address: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
  },
  status: "",
  subtotal: 0,
  discount: 0,
  shippingCharges: 0,
  tax: 0,
  total: 0,
  orderItems: [],
  _id: "",
  user: { name: "", _id: "" },
};

const ManageTransaction = () => {
  const { user } = useSelector(
    (state: { userReducer: userReducerInitialState }) => state.userReducer
  );
  const params = useParams();
  const navigate = useNavigate();

  const { isLoading, data, isError, error } = useOrderInfoQuery(params.id!);

  const {
    shippingInfo: { address, city, state, country, pinCode },
    orderItems,
    user: { name },
    status,
    tax,
    subtotal,
    total,
    discount,
    shippingCharges,
  } = data?.order || defaultData;

  const [updateOrder] = useUpdateOrderMutation();
  const [deleteOrder] = useDeleteOrderMutation();

  const handleUpdate = async () => {
    const res = await updateOrder({
      userId: user?._id!,
      orderId: data?.order._id!,
    });

    responseToast(res, navigate, "/admin/transaction");
  };
  const deleteHandler = async () => {
    const res = await deleteOrder({
      userId: user?._id!,
      orderId: data?.order._id!,
    });

    responseToast(res, navigate, "/admin/transaction");
  };

  if (isError) return <Navigate to={"/404"} />;
  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="product-management">
        {isLoading ? (
          <Skeleton length={16} />
        ) : (
          <>
            <section style={{ padding: "2rem" }}>
              <h2>OrderItems</h2>
              {orderItems.map((item) => (
                <OrderItemCard
                  key={item._id}
                  name={item.name}
                  photo={`${server}/${item.photo}`}
                  productId={item.productId}
                  _id={item._id}
                  quantity={item.quantity}
                  price={item.price}
                />
              ))}
            </section>
            <article className="shipping-info-card">
              <button className="product-delete-btn" onClick={deleteHandler}>
                <FaTrash />
              </button>
              <h1>Order Details</h1>
              <h5>User Details</h5>
              <p> Name: {name}</p>
              <p>
                Address: {`${address}, ${city}, ${state},${country} ${pinCode}`}
              </p>
              <h5>Amount Info</h5>
              <p> Subtotal: {subtotal}</p>
              <p> Shipping Charges: {shippingCharges}</p>
              <p> Tax: {tax}</p>
              <p> Discount: {discount}</p>
              <p> Total: {total}</p>

              <h5>Status Info</h5>
              <p>
                Status:{" "}
                <span
                  className={
                    status === "Delivered"
                      ? "purple"
                      : status === "Shipped"
                      ? "green"
                      : "red"
                  }
                >
                  {status}
                </span>
              </p>

              <button className="process-order-btn" onClick={handleUpdate}>
                Process Order
              </button>
            </article>
          </>
        )}
      </main>
    </div>
  );
};

const OrderItemCard = ({
  name,
  photo,
  price,
  quantity,
  productId,
}: OrderItemType) => (
  <div className="transaction-card">
    <img src={photo} alt={name} />
    <Link to={`/product/${productId}`}> {name}</Link>
    <span>
      ${price} X {quantity} = ${price * quantity}
    </span>
  </div>
);

export default ManageTransaction;
