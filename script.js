console.log("Website loaded!");

const socials = document.getElementById("socials");
const photography = document.getElementById("photography");
const about = document.getElementById("about")
const interests = document.getElementById("interests");

const socialsPanel = document.getElementById("socialsPanel");
const closeSocials = document.getElementById("closeSocials");

const aboutPanel = document.getElementById("aboutPanel");
const closeAbout = document.getElementById("closeAbout");

const interestsPanel = document.getElementById("interestsPanel");
const closeInterests = document.getElementById("closeInterests");

console.log(socials);
console.log(photography);
console.log(about);
console.log(interests);

socials.addEventListener("click", function(){
    socialsPanel.style.display = "block";
});

closeSocials.addEventListener("click", function(){
    socialsPanel.style.display = "none";
});

about.addEventListener("click", function(){
    aboutPanel.style.display = "block";
});

closeAbout.addEventListener("click", function(){
    aboutPanel.style.display = "none";
});

interests.addEventListener("click", function(){
    interestsPanel.style.display = "block";
});

closeInterests.addEventListener("click", function(){
    interestsPanel.style.display = "none";
});

