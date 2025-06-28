import { ReactElement, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Column } from "react-table";
import Sidebar from "../../components/admin/Sidebar";
import TableHOC from "../../components/admin/TableHOC";
import { Skeleton } from "../../components/Loading";
import { useAllOrdersQuery } from "../../redux/api/orderAPI";
import { CustomError } from "../../types/api-types";
import { userReducerInitialState } from "../../types/reducer-types";

interface DataType {
  user: string;
  amount: number;
  discount: number;
  quantity: number;
  status: ReactElement;
  action: ReactElement;
}

const columns: Column<DataType>[] = [
  {
    Header: "User",
    accessor: "user",
  },
  {
    Header: "Amount",
    accessor: "amount",
  },
  {
    Header: "Discount",
    accessor: "discount",
  },
  {
    Header: "QTY",
    accessor: "quantity",
  },
  {
    Header: "status",
    accessor: "status",
  },
  {
    Header: "Action",
    accessor: "action",
  },
];

const Transaction = () => {
  const { user } = useSelector(
    (state: { userReducer: userReducerInitialState }) => state.userReducer
  );

  const { isLoading, data, isError, error } = useAllOrdersQuery(user?._id!);

  const [rows, setRows] = useState<DataType[]>([]);

  if (isError) toast.error((error as CustomError).data.message);

  useEffect(() => {
    if (data)
      setRows(
        data.orders.map((item) => ({
          user: item.user.name,
          amount: item.total,
          discount: item.discount,
          quantity: item.orderItems.length,
          status: (
            <span
              className={
                item.status === "Processing"
                  ? "red"
                  : item.status === "Shipped"
                  ? "green"
                  : "purple"
              }
            >
              {item.status}
            </span>
          ),
          action: <Link to={`/admin/transaction/${item._id}`}>Manage</Link>,
        }))
      );
  }, [data]);

  const Table = TableHOC<DataType>(
    columns,
    rows,
    "dashboard-product-box",
    "Transactions",
    rows.length > 6
  )();
  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main>{isLoading ? <Skeleton length={16} /> : Table}</main>
    </div>
  );
};

export default Transaction;
