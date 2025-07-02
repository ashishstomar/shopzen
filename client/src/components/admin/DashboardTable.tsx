import { Column } from "react-table";
import TableHOC from "./TableHOC";

interface DataType {
  _id: string;
  amount: number;
  quantity: number;
  discount: number;
  status: string;
}

const columns: Column<DataType>[] = [
  {
    Header: "id",
    accessor: "_id",
  },
  {
    Header: "Amount",
    accessor: "amount",
  },
  {
    Header: "QTY",
    accessor: "quantity",
  },
  {
    Header: "Discount",
    accessor: "discount",
  },

  {
    Header: "Status",
    accessor: "status",
  },
];

const DashboardTable = ({ data = [] }: { data: DataType[] }) => {
  return TableHOC<DataType>(
    columns,
    data,
    "transaction-box",
    "Top Transaction"
  )();
};

export default DashboardTable;
