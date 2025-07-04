import Sidebar from "../../../components/admin/Sidebar";
import { BarChart } from "../../../components/admin/Charts";
import { useSelector } from "react-redux";
import { StoreState } from "../../../redux/store";
import { useBarQuery } from "../../../redux/api/dashboardAPI";
import toast from "react-hot-toast";
import { CustomError } from "../../../types/api-types";
import { Skeleton } from "../../../components/Loading";
import { getLastMonths } from "../../../utils/features";

const { last12Months, last6Months } = getLastMonths();

const BarCharts = () => {
  const { user } = useSelector((state: StoreState) => state.userReducer);
  const { isLoading, data, error, isError } = useBarQuery(user?._id!);

  const products = data?.charts.products || [];
  const orders = data?.charts.orders || [];
  const users = data?.charts.users || [];

  if (isError) toast.error((error as CustomError).data.message);
  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="chart-container">
        <h1>Bar Charts</h1>
        {isLoading ? (
          <Skeleton length={15} />
        ) : (
          <>
            <section>
              <BarChart
                data_1={products}
                data_2={users}
                labels={last6Months}
                title_1="Products"
                title_2="Users"
                bgColor_1={`hsla(247, 97.10%, 40.00%, 0.56)`}
                bgColor_2={`hsl(255, 96.70%, 88.00%)`}
              />
              <h2>Best Selling Products & Top Customers</h2>
            </section>
            <section>
              <BarChart
                horizontal={true}
                data_1={orders}
                data_2={[]}
                title_1="Products"
                title_2=""
                bgColor_1={`hsla(241, 97.10%, 40.00%, 0.65)`}
                bgColor_2=""
                labels={last12Months}
              />
              <h2>Best Selling Products & Top Customers</h2>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default BarCharts;
