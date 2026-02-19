let bull = document.querySelector(".bull");

window.addEventListener("mousemove", (e) => {
  bull.style.left = e.pageX + "px";
  bull.style.top = e.pageY + "px";
});
let petit = document.querySelector("h5");
petit.addEventListener("mousemove", (e) => {
  console.log(e);

  // let container = [e.target.firstChild];
  // console.log(container["0"]);
});
console.log(".bull");
