const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

links.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const projectGrid = document.getElementById("github-projects");
const repoCount = document.getElementById("repo-count");
const githubUsername = "vaidika-ghoghari";

function createRepoCard(repo, index) {
  const card = document.createElement("article");
  card.className = "project-card github-repo-card";

  const top = document.createElement("div");
  top.className = "project-top";
  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0") + " — GITHUB REPOSITORY";
  const symbol = document.createElement("span");
  symbol.className = "project-symbol";
  symbol.textContent = "⌘";
  top.append(number, symbol);

  const visual = document.createElement("div");
  visual.className = "project-visual repo-visual";
  const visualLabel = document.createElement("span");
  visualLabel.textContent = (repo.language || "CODE").toUpperCase();
  visual.append(visualLabel);

  const title = document.createElement("h3");
  title.textContent = repo.name.replace(/[-_]/g, " ");
  const description = document.createElement("p");
  description.textContent = repo.description || "A public project from my GitHub profile. Open the repository to explore its source code and README.";
  const tags = document.createElement("div");
  tags.className = "tags";

  [repo.language, repo.private ? "Private" : "Public"].filter(Boolean).forEach(label => {
    const tag = document.createElement("span");
    tag.textContent = label;
    tags.append(tag);
  });

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "View repository ↗";

  card.append(top, visual, title, description, tags, link);
  return card;
}

async function loadGitHubProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated&type=owner`);
    if (!response.ok) throw new Error("GitHub repository request failed");
    const repositories = await response.json();
    const projects = repositories
      .filter(repo => !repo.fork)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    projectGrid.replaceChildren();
    if (!projects.length) {
      projectGrid.textContent = "No public repositories were found.";
      repoCount.textContent = "0 projects";
      return;
    }

    projects.forEach((repo, index) => projectGrid.append(createRepoCard(repo, index)));
    repoCount.textContent = `${projects.length} public projects`;
  } catch (error) {
    repoCount.textContent = "GitHub projects";
    projectGrid.replaceChildren();
    const message = document.createElement("p");
    message.className = "project-footnote";
    message.textContent = "Projects could not be loaded automatically right now. Visit my GitHub profile to browse all repositories.";
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = `https://github.com/${githubUsername}?tab=repositories`;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Browse all GitHub repositories ↗";
    projectGrid.append(message, link);
  }
}

loadGitHubProjects();
