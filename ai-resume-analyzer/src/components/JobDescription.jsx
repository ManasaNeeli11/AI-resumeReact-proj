function JobDescription({
  jobDescription,
  setJobDescription,
}) {
  return (
    <div>
      <h2>Job Description</h2>

      <textarea
        rows={10}
        placeholder="Paste Job Description Here..."
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
      />
    </div>
  );
}

export default JobDescription;