import React from "react";

function UploadResume({
  selectedFile,
  setSelectedFile,
  jobDescription,
  resumeText,
  setResumeText,
  setScore,
  setMatchedSkills,
  setMissingSkills,
}) {

  const handleUpload = async () => {

    if (!selectedFile) {
      alert("Please select a resume");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter Job Description");
      return;
    }

    const formData = new FormData();

    formData.append("resume", selectedFile);
    formData.append("job_description", jobDescription);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/api/upload/",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      console.log(data);

      setResumeText(data.resume_text || "");
      setScore(data.ats_score || 0);
      setMatchedSkills(data.matched_skills || []);
      setMissingSkills(data.missing_skills || []);

    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  return (
    <div>

      <h2>Upload Resume</h2>

      <input
        type="file"
        accept=".pdf,.docx"
        onChange={(e) =>
          setSelectedFile(e.target.files[0])
        }
      />

      <br /><br />

      <button onClick={handleUpload}>
        Analyze Resume
      </button>

      <br /><br />

      <textarea
        rows="10"
        value={resumeText}
        readOnly
        placeholder="Extracted Resume Text"
      />

    </div>
  );
}

export default UploadResume;