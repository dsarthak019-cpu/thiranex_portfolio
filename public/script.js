
async function loadProjects() {
    const projectList = document.getElementById("project-list");
    const errorMessage = document.getElementById("project-error");

    try {
        const response = await fetch("/api/projects");

        if (!response.ok) {
            throw new Error("Unable to load projects");
        }

        const projects = await response.json();

        projectList.innerHTML = "";

        if (projects.length === 0) {
            projectList.textContent = "No projects added yet.";
            return;
        }

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description || "";

            const technologies = document.createElement("p");
            technologies.textContent = project.technologies || "";

            card.append(title, description, technologies);
            projectList.appendChild(card);
        });

    } catch (error) {
        errorMessage.textContent = "Unable to load projects. Please try again later.";
        console.error(error);
    }
}

loadProjects();