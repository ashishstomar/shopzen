import { useState } from "react";
import toast from "react-hot-toast";
import { BiMaleFemale } from "react-icons/bi";
import { BsSearch } from "react-icons/bs";
import { FaRegBell } from "react-icons/fa";
import { HiTrendingDown, HiTrendingUp } from "react-icons/hi";
import { useSelector } from "react-redux";
import userImg from "../../assets/images/user.svg";
import { BarChart, DoughnutChart } from "../../components/admin/Charts";
import DashboardTable from "../../components/admin/DashboardTable";
import Sidebar from "../../components/admin/Sidebar";
import { Skeleton } from "../../components/Loading";
import { useStatsQuery } from "../../redux/api/dashboardAPI";
import { StoreState } from "../../redux/store";
import { CustomError } from "../../types/api-types";
import { getLastMonths } from "../../utils/features";

const { last6Months } = getLastMonths();

const Dashboard = () => {
  const { user } = useSelector((state: StoreState) => state.userReducer);
  const { isLoading, data, error, isError } = useStatsQuery(user?._id!);

  const [input, setInput] = useState("");

  const stats = data?.stats!;

  if (isError) toast.error((error as CustomError).data.message);
  return (
    <div className="admin-wrapper">
      <Sidebar />
      <main className="dashboard">
        {isLoading ? (
          <Skeleton length={20} />
        ) : (
          <>
            {" "}
            <div className="bar">
              <BsSearch />
              <input
                type="text"
                placeholder="Search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <FaRegBell />
              <img
                src={user?.photo || userImg}
                alt={user?.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <section className="widget-container">
                <WidgetItem
                  percent={stats.percentChange.revenue}
                  value={stats.count.revenue}
                  title="Revenue"
                  color="rgb(0,115,255)"
                />
                <WidgetItem
                  percent={stats.percentChange.user}
                  value={stats.count.user}
                  title="Users"
                  color="rgb(4, 255, 63)"
                />
                <WidgetItem
                  percent={stats.percentChange.order}
                  value={stats.count.order}
                  title="Transactions"
                  color="rgb(255, 5, 5)"
                />
                <WidgetItem
                  percent={stats.percentChange.product}
                  value={stats.count.product}
                  title="Products"
                  color="rgb(0,115,255)"
                />
              </section>
            </div>
            <section className="graph-container">
              <div className="chart-revenue">
                <h2>Revenue & Transactions</h2>
                <div>
                  <BarChart
                    data_1={stats.chart.revenue}
                    data_2={stats.chart.order}
                    labels={last6Months}
                    title_1="Revenue"
                    title_2="Transaction"
                    bgColor_1="rgb(0,115,255)"
                    bgColor_2="rgba(53,162,235,0.8)"
                  />
                </div>
              </div>
              <div className="inventory">
                <h2>Inventory</h2>
                <div>
                  {stats.categoryCount.map((item) => {
                    const [title, value] = Object.entries(item)[0];

                    return (
                      <InventoryItem
                        key={title}
                        title={title}
                        value={value}
                        color={`hsl(${value * 4}, ${value}%, 50%)`}
                      />
                    );
                  })}
                </div>
              </div>
            </section>
            <section className="transaction-container">
              <div className="gender-ratio">
                <h2>Gender Ratio</h2>
                <DoughnutChart
                  labels={["Female", "Male"]}
                  data={[stats.userRatio.female, stats.userRatio.male]}
                  backgroundColor={[
                    "hsl(340, 81.50%, 55.50%)",
                    "rgba(45, 160, 236, 0.8)",
                  ]}
                  cutout={90}
                />
                <p>
                  <BiMaleFemale />
                </p>
              </div>
              <DashboardTable data={stats.latestTransactions} />
            </section>
          </>
        )}
      </main>
    </div>
  );
};

interface widgetItemProps {
  title: string;
  value: number;
  percent: number;
  color: string;
  amount?: boolean;
}

const WidgetItem = ({
  title,
  value,
  percent,
  color,
  amount = false,
}: widgetItemProps) => (
  <article className="widget">
    <div className="widget-info">
      <p>{title}</p>
      <h4>{amount ? `$${value}` : value} </h4>
      {percent > 0 ? (
        <span className="green">
          <HiTrendingUp /> + {`${percent > 10000 ? 9999 : percent}%`}
        </span>
      ) : (
        <span className="red">
          <HiTrendingDown /> {`${percent < -10000 ? -9999 : percent}%`}
        </span>
      )}
    </div>
    <div
      className="widget-circle"
      style={{
        background: `conic-gradient(${color} ${
          Math.abs(percent / 100) * 360
        }deg, rgb(243, 243, 243) 0)`,
      }}
    >
      <span style={{ color: color }}>
        {percent > 0 && `${percent > 10000 ? 9999 : percent}%`}
        {percent < 0 && `${percent < -10000 ? -9999 : percent}%`}
      </span>
    </div>
  </article>
);

interface inventoryItemProps {
  color: string;
  value: number;
  title: string;
}

const InventoryItem = ({ color, value, title }: inventoryItemProps) => (
  <div className="inventory-item">
    <h5>{title}</h5>
    <div>
      <div
        style={{
          backgroundColor: color,
          width: `${value}%`,
        }}
      ></div>
    </div>
    <span>{value}%</span>
  </div>
);

export default Dashboard;
