import { education } from "./data/education.js";
import { projectFilters, projects } from "./data/projects.js?v=20261211-2";
import { renderEducation } from "./ui/education.js";
import { initNavigation } from "./ui/navigation.js?v=20261206";
import { initProjects } from "./ui/projects.js?v=20261206-2";

initNavigation();
initProjects({ projects, filters: projectFilters });
renderEducation(education);

const currentYear = document.querySelector("[data-current-year]");
if (currentYear) currentYear.textContent = new Date().getFullYear();
