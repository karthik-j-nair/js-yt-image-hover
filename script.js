// let ele1 = document.querySelector("#ele1");
// let eleImg = document.querySelector("#ele1 img");

// ele1.addEventListener("mousemove", (dets)=>{
//     eleImg.style.top = dets.clientY + "px";
//     eleImg.style.left = dets.clientX + "px";
// })

// ele1.addEventListener("mouseenter", (dets)=>{
//     eleImg.style.opacity = 1;
// })
// ele1.addEventListener("mouseleave", (dets)=>{
//     eleImg.style.opacity = 0;
// })


let ele = document.querySelectorAll(".ele");

ele.forEach((val) => {
    val.addEventListener("mousemove", (dets) => {
        // val.childNodes[3].style.top = dets.clientY + "px";
        val.childNodes[3].style.left = dets.clientX + "px";
        // we checked the childNodes first to see in what postion is img present. 
        // console.log(val.childNodes);
    });

    val.addEventListener("mouseenter", () => {
        val.childNodes[3].style.opacity = 1;
    });
    val.addEventListener("mouseleave", () => {
        val.childNodes[3].style.opacity = 0;
    });
});