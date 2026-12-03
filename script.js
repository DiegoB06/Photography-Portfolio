// JavaScript Document
console.log("Javascript is successfully connected to the HTML document!");

const siteTitle = "My Design Portfolio";
let projectCount = 5;

console.log ("Site Title:", siteTitle);
console.log ("Current Project Count:", projectCount);

const mainHeading = document.querySelector("h1");
console.log("Selected Heading Element:", mainHeading);

mainHeading.style.color = "white";
mainHeading.style.cursor = "pointer";

mainHeading.textContent += " â˜¢ï¸ ";

mainHeading.addEventListener("click", function() {
	mainHeading.style.color = "lime";
	console.log("Heading was clicked! Interactivity unlocked.");
});

const menuBtn = document.querySelector("#menu-btn");
const navList = document.querySelector("#nav-list");

menuBtn.addEventListener("click", function() {
	navList.classList.toggle("show-nav");
	console.log("Mobile navigation menu toggled!");
});

const themeBtn = document.querySelector("#theme-btn");
const bodyElement = document.body;

themeBtn.addEventListener("click", function() {
	bodyElement.classList.toggle("dark-theme");
	
	if (bodyElement.classList.contains("dark-theme")) {
		themeBtn.textContent = "â˜€ï¸ Light Mode";
		console.log("Dark Mode Activated!");
	} else {
		themeBtn.textContent = "ðŸŒ™ Dark Mode";
		console.log("Light Mode Activated");
	}
});

const myProjects = [
	{
		title: "E-Commerce Web Store",
		category: "web",
		descriptions: "Responsive shopping platform built with HTML, CSS, and JS.",
		image: "https://via.placeholder.com/300x200"},
	
	{
		title: "Brand Identity Design",
		category: "graphics",
		descriptions: "Responsive shopping platform built with HTML, CSS, and JS.",
		image: "https://via.placeholder.com/300x200"
	}
];

const gridContainer = document.querySelector("#project-grid");

function displayProjects(projectList) {
	let cardsHTML = "";
	
	projectList.forEach(function(project) {
		cardsHTML += `
			<div class="project-card">
				<img src="${project.image}" alt="${project.title}">
				<h3>${project.title}</h3>
				<span class="tag">${project.category.toUpperCase()}</span>
				<p>${project.description}</p>
			</div>
		`;
	});
	gridContainer.innerHTML = cardsHTML;
}

const webOnly = myProjects.filter(function(project) {
	return project.category === "web";
});

console.log(webOnly);
const filterButtons = document.querySelectorAll(".filter-btn");

	filterButtons.forEach(button => {
	button.addEventListener("click", function(e) {
		const categoryTag = e.target.dataset.category;
		
		if (categoryTag === "all") {
			displayProjects(myProjects);
		} else {
			const filteredProjects = myProjects.filter(p => p.category === categoryTag);
			displayProjects(filteredProjects);
		}
	});
});
