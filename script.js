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

socials.addEventListener("click", function(event){
    if(hasDragged && event.detail !== 0) return;
    openPanel(socialsPanel);
});

closeSocials.addEventListener("click", function(){
    closeAllPanels();
});

about.addEventListener("click", function(event){
    if(hasDragged && event.detail !== 0) return;
    openPanel(aboutPanel)
});

closeAbout.addEventListener("click", function(){
    closeAllPanels();
});

interests.addEventListener("click", function(event){
    if(hasDragged && event.detail !== 0) return;
    openPanel(interestsPanel);
});

closeInterests.addEventListener("click", function(){
    closeAllPanels();
});

camera.addEventListener("click", function(event){
    if(hasDragged && event.detail !== 0) return;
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

const objects = document.querySelectorAll(".object");

let draggedObject = null;
let startX = 0;
let startY = 0;
let originalX = 0;
let originalY = 0;
let hasDragged = false;

objects.forEach(function(object){
    object.addEventListener("pointerdown", function(event){
        if(event.button !== 0) return;

        draggedObject = object;

        objects.forEach(function(item){
            item.classList.remove("onTop");
        });
        object.classList.add("onTop");

        startX = event.clientX;
        startY = event.clientY;

        originalX = object.offsetLeft;
        originalY = object.offsetTop;

        hasDragged = false;

        object.setPointerCapture(event.pointerId);
        console.log(draggedObject.id);
    })
})

document.addEventListener("pointermove", function(event){
    if(draggedObject === null) return;
    
    const moveX = (event.clientX - startX) / websiteScale;
    const moveY = (event.clientY - startY) / websiteScale;

    if(Math.abs(moveX) > 5 || Math.abs(moveY) > 5){
        hasDragged = true;
    }

    if(hasDragged){
        draggedObject.classList.add("dragging");

        let newX = originalX + moveX;
        let newY = originalY + moveY;

        const maxX = Math.max(0, baseWidth - draggedObject.offsetWidth);
        const maxY = Math.max(0, baseHeight - draggedObject.offsetHeight);

        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(0, Math.min(newY, maxY));

        draggedObject.style.left = `${newX}px`;
        draggedObject.style.top = `${newY}px`
    }
});

function stopDragging(){
    if(draggedObject == null) return;

    draggedObject.classList.remove("dragging");
    draggedObject = null;
}

document.addEventListener("pointerup", stopDragging);
document.addEventListener("pointercancel", stopDragging);

const resetPositions = document.getElementById("resetPositions");

resetPositions.addEventListener("click", function(){
    objects.forEach(function(object){
        object.style.left = "";
        object.style.top = "";
        object.classList.remove("onTop");
    });
});

console.log(window.innerWidth, window.innerHeight);

const website = document.getElementById("website");

const baseWidth = 2518;
const baseHeight = 1327;

let websiteScale = 1;

function resizeWebsite(){
    const scaleX = window.innerWidth / baseWidth;
    const scaleY = window.innerHeight / baseHeight;

    websiteScale = Math.min(scaleX, scaleY);

    website.style.transform = `translate(-50%, -50%) scale(${websiteScale})`;
}

window.addEventListener("resize", resizeWebsite);

resizeWebsite();