import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import UploadResume from "./components/UploadResume";
import JobDescription from "./components/JobDescription";
import ResultCard from "./components/ResultCard";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");

  const [score, setScore] = useState(0);
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);

  return (
    <>
      <Navbar />

      <div className="container">
        <UploadResume
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
          jobDescription={jobDescription}
          resumeText={resumeText}
          setResumeText={setResumeText}
          setScore={setScore}
          setMatchedSkills={setMatchedSkills}
          setMissingSkills={setMissingSkills}
        />

        <JobDescription
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
        />

        <ResultCard
          score={score}
          matchedSkills={matchedSkills}
          missingSkills={missingSkills}
        />
      </div>

      <Footer />
    </>
  );
}

export default App;