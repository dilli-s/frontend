import { useState } from "react";
import API from "../api/axios";

const CreateCampaign = () => {
  const [name, setName] = useState("");
  const [template, setTemplate] = useState("");

  const handleSubmit = async () => {
    await API.post("/campaigns", { name, template });
    alert("Campaign Created");
  };

  return (
    <div>
      <h2>Create Campaign</h2>

      <input
        placeholder="Campaign Name"
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="HTML Template"
        onChange={(e) => setTemplate(e.target.value)}
      />

      <button onClick={handleSubmit}>Create</button>
    </div>
  );
};

export default CreateCampaign;