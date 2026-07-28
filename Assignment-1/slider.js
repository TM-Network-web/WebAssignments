const slider = document.querySelector(".slider");
const nextBtn = document.getElementById("next-btn")
const prevBtn = document.getElementById("prev-btn")


const images = [
    "https://picsum.photos/id/1015/1200/700",
    "https://picsum.photos/id/1025/1200/700",
    "https://picsum.photos/id/1040/1200/700",
    "https://picsum.photos/id/1050/1200/700",
    "https://picsum.photos/id/1069/1200/700"
];


let currVal = 0;



   let imgEl = document.createElement("img");
   imgEl.src = images[0];
   slider.append(imgEl);


   prevBtn.addEventListener("click",()=>{

    if(currVal === 0){
        currVal = images.length - 1;
        imgEl.src = images[currVal];
    }else{
        currVal = currVal - 1;
        imgEl.src = images[currVal];
    }
    console.log(currVal);
   })


   nextBtn.addEventListener("click",()=>{
            if(currVal === images.length - 1){
                currVal = 0;
                imgEl.src = images[currVal];
            }else{
                currVal = currVal + 1;
                imgEl.src = images[currVal];
            }

            console.log(currVal);
   })