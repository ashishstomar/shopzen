import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { LineChart } from "../../../components/admin/Charts";
import Sidebar from "../../../components/admin/Sidebar";
import { Skeleton } from "../../../components/Loading";
import { useLineQuery } from "../../../redux/api/dashboardAPI";
import { StoreState } from "../../../redux/store";
import { CustomError } from "../../../types/api-types";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

const LineCharts = () => {
  const { user } = useSelector((state: StoreState) => state.userReducer);
  const { isLoading, data, error, isError } = useLineQuery(user?._id!);

  const discount = data?.charts.discount || [];
  const revenue = data?.charts.revenue || [];
  const users = data?.charts.users || [];
  const products = data?.charts.products || [];

  if (isError) toast.error((error as CustomError).data.message);

  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="chart-container">
        <h1>Line Charts</h1>
        {isLoading ? (
          <Skeleton length={15} />
        ) : (
          <>
            <section>
              <LineChart
                data={users}
                label="Users"
                backgroundColor={`rgba(93, 53, 255, 0.31)`}
                borderColor={`rgba(93, 53, 255, 0.83)`}
                labels={months}
              />
              <h2>Active Users</h2>
            </section>
            <section>
              <LineChart
                data={products}
                label="Products"
                backgroundColor={`rgba(255, 191, 53, 0.32)`}
                borderColor={`rgba(255, 184, 53, 0.83)`}
                labels={months}
              />
              <h2>Total SKUs </h2>
            </section>
            <section>
              <LineChart
                data={revenue}
                label="Revenue"
                backgroundColor={`rgba(5, 255, 101, 0.23)`}
                borderColor={`rgb(0, 254, 97)`}
                labels={months}
              />
              <h2>Total Revenue </h2>
            </section>
            <section>
              <LineChart
                data={discount}
                label="Discount"
                backgroundColor={`rgba(255, 53, 93, 0.44)`}
                borderColor={`rgba(185, 0, 0, 0.83)`}
                labels={months}
              />
              <h2>Discount Alloted </h2>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default LineCharts;
