
let firstSlideContainer = 
document.getElementsByClassName("slide--content")[0];

let secondSlideContainer = 
document.getElementsByClassName("slide--content--one")[0];

let secondCanvas = 
document.getElementsByClassName("second--canvas")[0];

secondSlideContainer.setAttribute("style","display:none");
secondCanvas.setAttribute("style","display:none");

let thirdCanvas = 
document.getElementsByClassName("third--canvas")[0];

thirdCanvas.setAttribute("style","display:none");



let containerToggleOne = setTimeout(function(){
	firstSlideContainer.setAttribute("style","display:none");
	secondSlideContainer.setAttribute("style","display:block");
},2500);


let removeFirstSlide = setTimeout(function(){
	document.getElementsByClassName("first--slide")[0].setAttribute("style","display:none;")
	secondCanvas.setAttribute("style","display:block");
},6500);

let removeSecondCanvas = setTimeout(function(){
	secondCanvas.setAttribute("style","display:none");
	thirdCanvas.setAttribute("style","display:block")
},9800)
let fourthCanvasWrapper = document.getElementsByClassName("fourth--canvas-wrapper")[0];
let fourthCanvas = document.getElementsByClassName("fourth--canvas")[0];

// hide everything initially
fourthCanvasWrapper.style.height = "0";
fourthCanvas.style.display = "none";

// when 3rd canvas ends
setTimeout(() => {
  thirdCanvas.style.opacity = "0";
  thirdCanvas.style.transition = "opacity 1s ease";

  // after fade out
  setTimeout(() => {
    thirdCanvas.style.display = "none";

    // expand wrapper (starts background reveal)
    fourthCanvasWrapper.classList.add("active");

    // delay to let wrapper start opening, then show canvas
    setTimeout(() => {
      fourthCanvas.style.display = "flex";

      // trigger internal animation smoothly
      requestAnimationFrame(() => {
        fourthCanvas.classList.add("active");
      });
    }, 800); // smoother reveal delay

  }, 1000); // after fade out
}, 15500); // match timing of 3rd canvas end
