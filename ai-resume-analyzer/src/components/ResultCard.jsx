function ResultCard({
  score,
  matchedSkills,
  missingSkills,
}) {
  return (
    <div className="score-box">

      <h2>🎯 ATS Score: {score}%</h2>

      <div className="skills">

        <div className="card">
          <h3>✅ Matched Skills</h3>

          <ul>
            {matchedSkills.map((skill,index)=>(
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>❌ Missing Skills</h3>

          <ul>
            {missingSkills.map((skill,index)=>(
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}

export default ResultCard;