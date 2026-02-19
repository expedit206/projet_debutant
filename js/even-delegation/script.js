const cells=document.querySelectorAll('.cell');
const txtinfo=document.querySelector('txt-info')
cells.forEach(cell=> cell.addEventListener("click", handcellclick))
function handcellclick(e){
    console.log(e.target);
}