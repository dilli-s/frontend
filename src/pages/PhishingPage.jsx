import { useParams, useNavigate } from "react-router-dom";
<<<<<<< HEAD
import API from "../api/axios";

const PhishingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await API.post(`/track/submit/${id}`);
    navigate("/education");
=======
import axios from "axios";

export default function PhishingPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    await axios.post(`http://localhost:5000/api/tracking/submit/${id}`, {
      username,
      password,
    });

    navigate("/caught");
>>>>>>> 457ed65 (deploy)
  };

  return (
    <div>
<<<<<<< HEAD
      <h2>Microsoft Login</h2>

      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={handleSubmit}>Login</button>
    </div>
  );
};

export default PhishingPage;
=======
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" />
        <input name="password" type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
>>>>>>> 457ed65 (deploy)
