let btn1 = document.querySelector('.hesab')
let btn2 = document.querySelector('.hesab2')
let btn3 = document.querySelector('.hesab3')

let netice1 = document.querySelector('#netice1')
let netice2 = document.querySelector('#netice2')
let netice3 = document.querySelector('#netice3')

btn1.onclick = function(){
    let a = document.querySelector('#kvadrat').value
    netice1.innerHTML = "Kvadratın sahəsi: " + (a*a)
}

btn2.onclick = function(){
    let u = document.querySelector('#uzun').value
    let e = document.querySelector('#en').value
    netice2.innerHTML = "Düzbucağın sahəsi: " + (u*e)
}

btn3.onclick = function(){
    let r = document.querySelector('#radius').value
    netice3.innerHTML = "Dairənin sahəsi: " + (3.14*r*r)
}