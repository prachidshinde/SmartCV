const resumeForm = document.getElementById("resumeForm");
const previewBtn = document.getElementById("previewBtn");

const projectContainer = document.getElementById("projectContainer");
const addProjectBtn = document.getElementById("addProjectBtn");

// Add another project
addProjectBtn.addEventListener("click", function () {

    const newProject = document.createElement("div");
    newProject.className = "project-entry";

    newProject.innerHTML = `
        <hr>

        <label>Project Name</label>
        <input type="text" class="project-name"
            placeholder="Enter project name">

        <label>Project Description</label>
        <textarea class="project-description"
            placeholder="Describe your project"></textarea>

        <button type="button" class="remove-project-btn">
            Remove Project
        </button>
    `;

    projectContainer.appendChild(newProject);

    newProject.querySelector(".remove-project-btn")
        .addEventListener("click", function () {
            newProject.remove();
        });
});

previewBtn.addEventListener("click", function () {

    // Personal Information
    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const location = document.getElementById("location").value;

    // Other Information
    const linkedin = document.getElementById("linkedin").value;
    const github = document.getElementById("github").value;
    const summary = document.getElementById("summary").value;
    const degree = document.getElementById("degree").value;
    const college = document.getElementById("college").value;
    const year = document.getElementById("year").value;
    const skills = document.getElementById("skills").value;
    

    // Display Information
    document.getElementById("previewName").textContent =
        name || "Your Name";

    const contactPreview = document.getElementById("previewContact");

    contactPreview.innerHTML = "";

    const basicDetails = [email, phone, location].filter(Boolean);

    contactPreview.textContent = basicDetails.join(" | ");

    function addProfileLink(url, label) {
    if (!url) return;

    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    contactPreview.append(" | ", link);
    }

    addProfileLink(linkedin, "LinkedIn");
    addProfileLink(github, "GitHub");

    document.getElementById("previewSummary").textContent =
        summary || "Your summary will appear here.";

    document.getElementById("previewEducation").textContent =
        `${degree} - ${college} (${year})`;

    document.getElementById("previewSkills").textContent =
        skills || "Your skills will appear here.";

    // Display all projects in resume preview
const previewProjects = document.getElementById("previewProjects");

previewProjects.innerHTML = "";

const projects = document.querySelectorAll(".project-entry");

let hasProjects = false;

projects.forEach(function (entry, index) {

    const projectName = entry.querySelector(".project-name").value.trim();
    const projectDescription = entry.querySelector(".project-description").value.trim();

    if (!projectName && !projectDescription) {
        return;
    }

    hasProjects = true;

    const projectBlock = document.createElement("div");

    const title = document.createElement("h4");
    title.textContent = projectName || `Project ${index + 1}`;

    const description = document.createElement("p");
    description.textContent = projectDescription;

    projectBlock.appendChild(title);

    if (projectDescription) {
        projectBlock.appendChild(description);
    }

    previewProjects.appendChild(projectBlock);
});

if (!hasProjects) {
    previewProjects.textContent = "Your projects will appear here.";
}

});


const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", async function () {
    const resume = document.getElementById("resumePreview");

    // Store the original styling
    const oldWidth = resume.style.width;
    const oldMaxWidth = resume.style.maxWidth;
    const oldMargin = resume.style.margin;
    const oldBoxSizing = resume.style.boxSizing;
    const oldBorder = resume.style.border;

    // Give the resume a proper A4 printable width
    resume.style.width = "190mm";
    resume.style.maxWidth = "none";
    resume.style.margin = "0";
    resume.style.boxSizing = "border-box";
    resume.style.border = "none";

    const options = {
        margin: 10,
        filename: "My_Resume.pdf",
        image: {
            type: "jpeg",
            quality: 0.98
        },
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollX: 0,
            scrollY: 0
        },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        },
        pagebreak: {
            mode: ["css", "legacy"]
        }
    };

    try {
        await html2pdf()
            .set(options)
            .from(resume)
            .save();
    } catch (error) {
        console.error("PDF download error:", error);
        alert("PDF download failed. Please try again.");
    } finally {
        // Restore the original website layout
        resume.style.width = oldWidth;
        resume.style.maxWidth = oldMaxWidth;
        resume.style.margin = oldMargin;
        resume.style.boxSizing = oldBoxSizing;
        resume.style.border = oldBorder;
    }
});