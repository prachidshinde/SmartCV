const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", async function () {

    const candidateSkills = document.getElementById("candidateSkills").value;
    const jobDescription = document.getElementById("jobDescription").value;

    const matchResult = document.getElementById("matchResult");

    if (candidateSkills.trim() === "" || jobDescription.trim() === "") {
        matchResult.innerHTML = "<p>Please enter both your skills and the job description.</p>";
        return;
    }

    matchResult.innerHTML = "<p>Analyzing your job match...</p>";

    try {
        const response = await fetch("/api/match", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                candidate_skills: candidateSkills,
                job_description: jobDescription
            })
        });

        const result = await response.json();

        matchResult.innerHTML = `
            <h3>Your Match Results</h3>
            <h2>${result.match_percentage}% Match</h2>

            <div class="progress-bar">
            <div class="progress-fill" style="width: ${result.match_percentage}%;"></div>
            </div>
            <p><strong>Matched Skills:</strong> ${result.matched_skills.join(", ") || "None"}</p>
            <p><strong>Missing Skills:</strong> ${result.missing_skills.join(", ") || "None"}</p>

            <h3>Recommended Skills to Learn</h3>

            <ul>
             ${result.recommendations.map(item => `<li>${item}</li>`).join("") || 
             "<li>Great! No additional skills recommended.</li>"}
            </ul>
        `;

    } catch (error) {
        matchResult.innerHTML = "<p>Something went wrong. Please check whether the Python server is running.</p>";
        console.error(error);
    }
});

console.log("SmartCV Matcher JavaScript is loaded!")


console.log("Analyze button: ", analyzeBtn)