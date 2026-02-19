orange=document.querySelector('.orange');
body=document.querySelector('body');
start=document.querySelector('.start')
let i=0;
main=document.querySelector('.main');
let verif='autre';
// if(document.cick){
//     verif='faux';
// }
start.addEventListener("click", ()=> {
    verif='true';    
    while(i<=2){
        orange.style.left=0+'%';
        orange.style.top=0+ 'vh';
        
        orange.style.left=Math.random()*102 + '%';
        orange.style.top=100+ 'vh';
        i++;
    }
    // console.log(i);
})

main.addEventListener("click", (e)=>{
    verif='false'
    console.log(e);
    body.textContent="votre score"
    })




// if(verif=='faux'){
//     body.target.textContent="votre score"
// }



// window.addEventListener("click", (e)=>{
//     console.log(e);
//     orange.style.left=(Math.random()*e.x)+ 1 + 'px';
//     orange.style.left=Math.random()*102 + '%';
//     orange.style.top=100+ 'vh';

// })
// function bouge(){
//     orange.style.left=Math.random()*102 + '%';
//     orange.style.top=Math.random()*100+ 'vh';
// }
// bouge();