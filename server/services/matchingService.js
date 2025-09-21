exports.calculateMatchScores = (userProfile, allInternships) => {
    // Convert user's CGPA percentage to a 10-point scale internally
    const userCgpaOn10 = userProfile.cgpa / 10;

    const scoredInternships = allInternships.map(internship => {
        let score = 0;
        let matchReasons = [];

        // A. CGPA Filter: Use the CONVERTED value for comparison.
        if (internship.minCGPA > 0 && userCgpaOn10 < internship.minCGPA) {
            return null; // DISQUALIFIED: CGPA too low.
        }

        // B. Skills Match (Max 60 points)
        const userSkills = new Set(userProfile.skills.map(s => s.toLowerCase()));
        const requiredSkills = new Set(internship.requiredSkills.map(s => s.toLowerCase()));
        let commonSkillsCount = 0;
        
        if (requiredSkills.size > 0) {
            for (const skill of requiredSkills) {
                if (userSkills.has(skill)) {
                    commonSkillsCount++;
                }
            }
            score += (commonSkillsCount / requiredSkills.size) * 60;
            if (commonSkillsCount > 0) {
                matchReasons.push(`${commonSkillsCount}/${requiredSkills.size} skills matched`);
            }
        }

        // C. Preferences Match (Max 30 points)
        if (userProfile.prefLocation === internship.location) {
            score += 10;
            matchReasons.push("Preferred location");
        }
        if (userProfile.domain === internship.companyDetails.industry) {
            score += 10;
            matchReasons.push("Preferred domain");
        }

        // --- NEW: Smarter Work Mode Matching Logic (Max 10 points) ---
        const userModePref = userProfile.workMode;
        const internshipMode = internship.workMode;

        if (userModePref === internshipMode) {
            score += 10; // Perfect match
            matchReasons.push("Work mode matched");
        } else if (userModePref === 'Hybrid') {
            score += 10; // Hybrid user is a perfect match for On-site or Remote
            matchReasons.push("Flexible work mode");
        } else if (internshipMode === 'Hybrid') {
            score += 5; // On-site/Remote user is a partial match for Hybrid
            matchReasons.push("Partial work mode match");
        }
        // --- END OF NEW LOGIC ---


        // D. Affirmative Action Bonus (Max 20 points)
        const userCategory = userProfile.category;
        if (internship.preferredCategories && internship.preferredCategories.includes(userCategory)) {
            score += 20;
            matchReasons.push(`Bonus for ${userCategory} category`);
        }

        // E. Past Participation Penalty
        if (userProfile.pastInternships === 'Yes' && !internship.allowPastInterns) {
            score -= 25;
            matchReasons.push(`Penalty for past participation`);
        }
        
        // F. CGPA Bonus (Max 5 points): Use the CONVERTED value for the bonus calculation.
        if (internship.minCGPA > 0 && userCgpaOn10 > internship.minCGPA) {
            let bonus = Math.min((userCgpaOn10 - internship.minCGPA), 2) * 2.5;
            score += bonus;
        }

        return {
            ...internship,
            matchScore: Math.max(0, Math.min(100, Math.round(score))), // Cap score between 0-100
            matchReasons: matchReasons,
        };
    });

    const validInternships = scoredInternships
        .filter(internship => internship !== null)
        .sort((a, b) => b.matchScore - a.matchScore);

    return validInternships;
};