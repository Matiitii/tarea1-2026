
let boton = document.querySelector('#modoOscuro')
let body = document.querySelector('body')
let boton1 = document.querySelector('#pag')
let boton2 = document.querySelector('#music')
boton.onclick = function(){
    body.classList.toggle('dark')
}

