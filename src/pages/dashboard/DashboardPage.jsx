import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboard } from "../../slices/dashboardSlice";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);
console.log(data,'data')
  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  if (isLoading) return <p>Loading dashboard...</p>;
  if (!data) return null;

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>
        Welcome back, {user?.name}
      </h2>

      {/* =======================
          STATS ROW
      ======================== */}
      <div style={styles.statsContainer}>
        <StatCard title="Today's Sales" value={`₹ ${data.todaySales}`} />
        <StatCard title="Monthly Sales" value={`₹ ${data.monthlySales}`} />
        <StatCard title="Today's Orders" value={data.todayOrders} />
        <StatCard title="Pending Orders" value={data.pendingOrders} />
        <StatCard title="Low Stock Items" value={data.lowStockCount} />
        <StatCard title="Today's Wastage" value={`₹ ${data.todayWastageCost}`} />
      </div>

      {/* =======================
          TOP ITEMS + RECENT ORDERS
      ======================== */}
      <div style={styles.bottomSection}>
        {/* Top Selling Items */}
        <div style={styles.card}>
          <h3>Top Selling Items</h3>
          <table width="100%">
            <thead>
              <tr>
                <th align="left">Item</th>
                <th align="right">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {data.topItems?.map((item, index) => (
                <tr key={index}>
                  <td>{item._id}</td>
                  <td align="right">{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Orders */}
        <div style={styles.card}>
          <h3>Recent Orders</h3>
          <table width="100%">
            <thead>
              <tr>
                <th align="left">Order ID</th>
                <th align="center">Table</th>
                <th align="right">Amount</th>
                <th align="center">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentOrders?.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td align="center">{order.table}</td>
                  <td align="right">₹ {order.amount}</td>
                  <td align="center">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ==========================
   REUSABLE STAT CARD
========================== */
const StatCard = ({ title, value }) => {
  return (
    <div style={styles.statCard}>
      <h4 style={{ marginBottom: "10px", color: "#555" }}>{title}</h4>
      <h2 style={{ margin: 0 }}>{value}</h2>
    </div>
  );
};

/* ==========================
   SIMPLE STYLES
========================== */
const styles = {
  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  statCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  bottomSection: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
};

export default DashboardPage;