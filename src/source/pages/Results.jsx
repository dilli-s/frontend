import { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

const Results = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    API.get(`/campaigns/${id}/results`)
      .then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Results</h2>
      <p>Open Rate: {data.openRate}%</p>
      <p>Click Rate: {data.clickRate}%</p>
      <p>Compromise Rate: {data.compromiseRate}%</p>
    </div>
  );
};

export default Results;