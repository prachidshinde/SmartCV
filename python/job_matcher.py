import re


def analyze_match(candidate_skills, job_description):

    # Skills our matcher can recognize
    available_skills = [
        "html", "css", "javascript", "python",
        "java", "react", "sql", "figma",
        "git", "bootstrap", "django", "flask"
    ]

    # Check whether a skill exists as a complete word
    def contains_skill(text, skill):
        pattern = r"\b" + re.escape(skill) + r"\b"
        return bool(re.search(pattern, text, re.IGNORECASE))

    # Find skills required by the job
    required_skills = [
        skill for skill in available_skills
        if contains_skill(job_description, skill)
    ]

    # Find skills the candidate already has
    matched_skills = [
        skill for skill in required_skills
        if contains_skill(candidate_skills, skill)
    ]

    # Find missing skills
    missing_skills = [
        skill for skill in required_skills
        if skill not in matched_skills
    ]

    # Calculate match percentage
    if len(required_skills) == 0:
        match_percentage = 0
    else:
        match_percentage = round(
            len(matched_skills) / len(required_skills) * 100
        )

    # Generate recommendations
    recommendations = []

    for skill in missing_skills:
        recommendations.append(
            f"Consider learning {skill.upper()} to improve your job match."
        )

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "recommendations": recommendations
    }