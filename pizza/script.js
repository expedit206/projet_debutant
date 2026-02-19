let burgerMenu= document.querySelector('#burger-menu')
let navigation= document.querySelector('.navigation')
let links= document.querySelectorAll('.navigation a')
let nav= document.querySelector('nav')
let sections= document.querySelectorAll('section')
burgerMenu.addEventListener('click', ()=>{
    // burgerMenu.classList.toggle('fa-list')
    burgerMenu.classList.toggle('fa-x')
    navigation.classList.toggle('active')
    
})


links.forEach(link=>{
    link.addEventListener('click',()=>{
        burgerMenu.classList.remove('fa-x')
        navigation.classList.remove('active')
        
})
})

window.addEventListener('scroll',()=>{
    navigation.classList.remove('active')

    nav.classList.toggle('active', window.scrollY>0)
})

window.addEventListener('scroll',()=>{
    
    sections.forEach(section => {
        let offsetHeight=section.offsetHeight
        let offsetTop=section.offsetTop
        let id= section.getAttribute('id')
        
        if(window.scrollY>offsetTop-400 && window.scrollY<offsetTop+offsetHeight){
            links.forEach(link => {
    link.classList.remove('active')
});
document.querySelector(`.navigation a[href*=${id}]`).classList.toggle('active')

        }
    })
})
sections.forEach(section => {
    
    section.addEventListener('click',()=>{
        navigation.classList.remove('active')
        burgerMenu.classList.remove('fa-x')
    })
        
});