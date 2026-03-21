import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

const PhishingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await API.post(`/track/submit/${id}`);
    navigate("/education");
  };

  return (
    <div>
      <h2>Microsoft Login</h2>

      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={handleSubmit}>Login</button>
    </div>
  );
};

export default PhishingPage;