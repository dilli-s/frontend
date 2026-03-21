import { useState } from "react";
import API from "../api/axios";

const UploadTargets = () => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    await API.post("/targets/upload", formData);
    alert("Uploaded!");
  };

  return (
    <div>
      <h2>Upload CSV</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default UploadTargets;