let likeimage = document.getElementById("like");

let container = document.getElementById("like_button_container");

let heading = document.getElementById("heading");

let count = document.getElementById("count_container");

let likescontainer = document.getElementById("likes_container");

let stars = document.getElementsByClassName("stars");

let star1 = stars[0];
let star2 = stars[1];
let star3 = stars[2];
let star4 = stars[3];



count.textContent="0";
count.style.display="none";

container.addEventListener("click",()=>{
    
    star1.style.visibility="visible";

    setTimeout(()=>{
        star2.style.visibility="visible";
        star1.style.visibility="hidden";
    },50)

    setTimeout(()=>{
        star3.style.visibility="visible";
        star2.style.visibility="hidden";
    },100)

    setTimeout(() => {
        star4.style.visibility="visible";
        star3.style.visibility="hidden";
    }, 150);

    setTimeout(()=>{
        star4.style.visibility="hidden";
    },200)
    
         
    likeimage.style.transform="scale(1.5) skewY(-20deg)";
    likeimage.style.color="white";

    count.textContent++;
    count.style.display="block"
    likescontainer.style.display="flex";


    setTimeout(()=>{
        likeimage.style.transform="scale(1) skewY(0deg)";
        likeimage.style.color="transparent";

    },200)

    heading.style.transform="translateY(-5px)"

    setTimeout(()=>{
        heading.style.transform="translateY(0px)";
    },200)
})

document.addEventListener("click",()=>{
    location.reload();
})

container.addEventListener("click",(e)=>{
    e.stopPropagation();
})