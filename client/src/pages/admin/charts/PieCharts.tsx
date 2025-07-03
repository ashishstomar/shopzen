import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { DoughnutChart, PieChart } from "../../../components/admin/Charts";
import Sidebar from "../../../components/admin/Sidebar";
import { Skeleton } from "../../../components/Loading";
import { usePieQuery } from "../../../redux/api/dashboardAPI";
import { StoreState } from "../../../redux/store";
import { CustomError } from "../../../types/api-types";

const PieCharts = () => {
  const { user } = useSelector((state: StoreState) => state.userReducer);
  const { isLoading, data, error, isError } = usePieQuery(user?._id!);

  const categories = data?.charts.productCategories!;
  const stock = data?.charts.stockAvailability!;
  const ageGroup = data?.charts.userAgeGroup!;
  const revenue = data?.charts.revenueDistribution!;
  const isAdmin = data?.charts.adminCustomer!;
  const order = data?.charts.orderFullfillment!;

  if (isError) toast.error((error as CustomError).data.message);

  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="chart-container">
        {isLoading ? (
          <Skeleton length={15} />
        ) : (
          <>
            {" "}
            <h1>Pie & Doughnut Charts</h1>
            <section>
              <div>
                <PieChart
                  labels={["Processing", "Shipped", "Deliverd"]}
                  data={[order.processing, order.shipped, order.delivered]}
                  backgroundColor={[
                    `hsla(110, 80.40%, 50.00%, 0.27)`,
                    `hsla(110, 80.40%, 40.00%, 0.67)`,
                    `hsla(110, 50.30%, 30.00%, 0.42)`,
                  ]}
                  offset={[0, 0, 50]}
                />
              </div>
              <h2>Order Fulfillment Ratio</h2>
            </section>
            <section>
              <div>
                <DoughnutChart
                  labels={categories.map((cat) => Object.keys(cat)[0])}
                  data={categories.map((cat) => Object.values(cat)[0])}
                  backgroundColor={categories.map(
                    (cat) =>
                      `hsla(${Object.values(cat)[0] * 24},${
                        Object.values(cat)[0]
                      }%, 50.00%, 0.69)`
                  )}
                  legends={false}
                  offset={[0, 0, 0, 80]}
                />
              </div>
              <h2>Product Category Ratio</h2>
            </section>
            <section>
              <div>
                <DoughnutChart
                  labels={["Out Of Stock", "In Stock"]}
                  data={[stock.outOfStock, stock.inStock]}
                  backgroundColor={[
                    `hsla(4, 86.40%, 53.70%, 0.67)`,
                    `hsla(108, 58.50%, 40.60%, 0.67)`,
                  ]}
                  legends={false}
                  offset={[0, 80]}
                  cutout={"70%"}
                />
              </div>
              <h2>Product Stock Ratio</h2>
            </section>
            <section>
              <div>
                <DoughnutChart
                  labels={[
                    "Marketing Cost",
                    "Discount",
                    "Burnt",
                    "Production Cost",
                    "Net Margin",
                  ]}
                  data={[
                    revenue.marketingCost,
                    revenue.discount,
                    revenue.burnt,
                    revenue.productionCost,
                    revenue.netMargin,
                  ]}
                  backgroundColor={[
                    "rgb(53, 162, 255)",
                    "rgb(53, 255, 221)",
                    "rgb(124, 53, 255)",
                    "rgb(53, 104, 255)",
                    "rgb(53, 70, 255)",
                  ]}
                  legends={false}
                  offset={[20, 30, 20, 30, 80]}
                />
              </div>
              <h2>Revenue Distribution</h2>
            </section>
            <section>
              <div>
                <PieChart
                  labels={[
                    "Teenager(Below 20)",
                    "Adult(Below 20-40)",
                    "Older(Over 40)",
                  ]}
                  data={[ageGroup.teen, ageGroup.adult, ageGroup.old]}
                  backgroundColor={[
                    `hsla(56, 100.00%, 50.00%, 0.59)`,
                    `hsla(40, 90.40%, 50.80%, 0.67)`,
                    `hsla(21, 100.00%, 57.60%, 0.42)`,
                  ]}
                  offset={[0, 0, 50]}
                />
              </div>
              <h2>Age Group Ratio Of Users</h2>
            </section>
            <section>
              <div>
                <DoughnutChart
                  labels={["Admin", "Customers"]}
                  data={[isAdmin.admin, isAdmin.customer]}
                  backgroundColor={[
                    `hsla(193, 86.40%, 53.70%, 0.67)`,
                    `hsla(269, 72.50%, 41.40%, 0.67)`,
                  ]}
                  offset={[0, 80]}
                />
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default PieCharts;
