let chiffres="3456789"
let lettreMajuscule="AZERTYUIOPQSDFGHJKLMWXCVBN"
let lettreMinuscule="azertyuiopqsdfghjklmwxcvbn"
let caracteresSpeciaux="%?./¨£!;:*><µ§~{|\`^@]+0}"
let boxMinuscule=document.querySelector('#lettreMinuscule')
let boxMajuscule=document.querySelector('#lettreMajuscule')
let boxChiffre=document.querySelector('#chiffres')
let boxCaracteres=document.querySelector('#caracteres')
let button=document.querySelector('button')
let mot=[]
button.addEventListener('click', ()=>{
    let magasin=new Array()
if(boxMinuscule.checked) magasin.push(...lettreMinuscule)
if(boxMajuscule.checked) magasin.push(...lettreMajuscule)
if(boxChiffre.checked) magasin.push(chiffres)
if(boxCaracteres.checked) magasin.push(caracteresSpeciaux)
// magasin=magasin.slitp('')
console.log(magasin);
i=0
//    while(mot.length<8){
// mot[i]=
//    }  

    })
