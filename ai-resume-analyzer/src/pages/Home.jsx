import { useState } from "react";
function UploadResume() {

  const [selectedFile, setSelectedFile] = useState(null);
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a resume first");
      return;
    }
    
    const formData = new FormData();
    formData.append("resume", selectedFile);
    
    try {
      const response = await fetch("http://127.0.0.1:8000/api/upload/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);
      alert("Resume uploaded successfully!");
    
    } catch (error) {
      console.log(error);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h2>Upload Resume</h2>

      <input
        type="file"
        onChange={(e) => setSelectedFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={handleUpload}>
        Upload Resume
      </button>
    </div>
  );
}
export default UploadResume;