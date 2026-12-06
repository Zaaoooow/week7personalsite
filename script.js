console.log("Website loaded!");

const socials = document.getElementById("socials");
const camera = document.getElementById("camera");
const about = document.getElementById("about")
const interests = document.getElementById("interests");

const socialsPanel = document.getElementById("socialsPanel");
const closeSocials = document.getElementById("closeSocials");

const aboutPanel = document.getElementById("aboutPanel");
const closeAbout = document.getElementById("closeAbout");

const interestsPanel = document.getElementById("interestsPanel");
const closeInterests = document.getElementById("closeInterests");

const cameraPanel = document.getElementById("cameraPanel");
const closeCamera = document.getElementById("closeCamera");

const overlay = document.getElementById("overlay");

const hobbies = document.querySelectorAll(".hobbyList li");
const hobbyDescription = document.getElementById("hobbyDescription");


console.log(socials);
console.log(camera);
console.log(about);
console.log(interests);
console.log(hobbies);


function closeAllPanels(){
    socialsPanel.classList.remove("active");
    aboutPanel.classList.remove("active");
    interestsPanel.classList.remove("active");
    cameraPanel.classList.remove("active");
    overlay.classList.remove("active");
}
function openPanel(panel){
    closeAllPanels();
    panel.classList.add("active");
    overlay.classList.add("active");
}

socials.addEventListener("click", function(){
    openPanel(socialsPanel);
});

closeSocials.addEventListener("click", function(){
    closeAllPanels();
});

about.addEventListener("click", function(){
    openPanel(aboutPanel)
});

closeAbout.addEventListener("click", function(){
    closeAllPanels();
});

interests.addEventListener("click", function(){
    openPanel(interestsPanel);
});

closeInterests.addEventListener("click", function(){
    closeAllPanels();
});

camera.addEventListener("click", function(){
    openPanel(cameraPanel);
});

closeCamera.addEventListener("click", function(){
    closeAllPanels();
});

overlay.addEventListener("click", function(){
    closeAllPanels();     
})

document.addEventListener("keydown", function(event){
    if(event.key == "Escape"){
        closeAllPanels();
    }
})

hobbies.forEach(function(hobby) {
    hobby.addEventListener("click", function() {
        hobbies.forEach(function(item){
            item.classList.remove("selected");
        });
        hobby.classList.add("selected");

        hobbyDescription.classList.add("fade");

        setTimeout(function(){
            hobbyDescription.textContent = hobby.dataset.description;
            hobbyDescription.classList.remove("fade");
        }, 150)
    });
});