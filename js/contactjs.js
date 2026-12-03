console.log("Javascript is successfully connected to the HTML document!");

const siteTitle = "My Design Portfolio";
let projectCount = 5;

console.log ("Site Title:", siteTitle);
console.log ("Current Project Count:", projectCount);

const mainHeading = document.querySelector("h1");
console.log("Selected Heading Element:", mainHeading);

mainHeading.style.color = "white";
mainHeading.style.cursor = "pointer";

mainHeading.textContent += "";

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
