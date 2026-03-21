import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div className="p-4">
        <h1>Dashboard</h1>

        <div className="grid">
          <div>Total Campaigns</div>
          <div>Open Rate</div>
          <div>Click Rate</div>
          <div>Compromise Rate</div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;