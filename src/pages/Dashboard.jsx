<<<<<<< HEAD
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
=======
import React from "react";
import { useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [email, setEmail] = useState("");

  const handleSend = async () => {
    await axios.post("http://localhost:5000/api/campaign/create", {
      email,
    });
    alert("Email sent!");
  };

  return (
    <div>
      <h1>PhishScale Dashboard</h1>
      <input
        type="email"
        placeholder="Enter target email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSend}>Launch Campaign</button>
    </div>
  );
}
>>>>>>> 457ed65 (deploy)
