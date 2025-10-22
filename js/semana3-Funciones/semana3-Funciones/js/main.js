// function saludar () {
//     console.log("Hola coder!!!")
// }

// saludar()

// function sumar () {
//     let numeroA = 15
//     let numeroB = 30
//     let resultado = numeroA + numeroB

//     // console.log(resultado)
//     return resultado
// }
// console.log(sumar())

// let calculo = sumar()
// let conIVA = calculo*1.21
// console.log(conIVA)

// const restar = function () {
//     let numeroA = 15
//     let numeroB = 30
//     let resultado = numeroA - numeroB

//     return resultado
// }
// console.log(restar())

// let primerNumero = parseInt(prompt("Ingrese el primer numero"))
// let segundoNumero = parseInt(prompt("Ingrese el segundo numero"))

// function sumar(numeroA, numeroB) {
//     let resultado = numeroA + numeroB
//     console.log(resultado)
// }

// sumar(primerNumero,segundoNumero)


// const calculadoraDel10 = function(numeroA) {
//     console.log(numeroA*10)
// }

// const calculadoraDel10 = (numeroA) => {
//     console.log(numeroA*10)
// }

// const calculadoraDel10 = numeroA => {
//     console.log(numeroA*10)
// }

// const calculadoraDel10 = numeroA => numeroA*10

// console.log(calculadoraDel10(5))

// const multiplicar = (numeroA, numeroB) => numeroA*numeroB
// console.log(multiplicar(8,7))



// Funciones

function sumar() {
    let numeroA = parseInt(prompt("Ingrese el primer numero"))
    let numeroB = parseInt(prompt("Ingrese el segundo numero"))
    let resultado = numeroA + numeroB
    alert(numeroA + " + " + numeroB + " = " + resultado)
}

function restar() {
    let numeroA = parseInt(prompt("Ingrese el primer numero"))
    let numeroB = parseInt(prompt("Ingrese el segundo numero"))
    let resultado = numeroA - numeroB
    alert(numeroA + " - " + numeroB + " = " + resultado)
}

function multiplicar() {
    let numeroA = parseInt(prompt("Ingrese el primer numero"))
    let numeroB = parseInt(prompt("Ingrese el segundo numero"))
    let resultado = numeroA * numeroB
    alert(numeroA + " x " + numeroB + " = " + resultado)
}

function dividir() {
    let numeroA = parseInt(prompt("Ingrese el primer numero"))
    let numeroB = parseInt(prompt("Ingrese el segundo numero"))
    let resultado = numeroA / numeroB
    alert(numeroA + " / " + numeroB + " = " + resultado)
}



let menu = parseInt(prompt("Elija una opcion: \n 1-Sumar \n 2-Restar \n 3-Multiplicar \n 4-Dividir \n 5-Salir"))

while(menu !== 5) {
    switch(menu) {
        case 1:
            sumar()
            break
        case 2:
            restar()
            break
        case 3:
            multiplicar()
            break
        case 4:
            dividir()
            break
        default:
            alert("Opcion incorrecta")
    }
    menu = parseInt(prompt("Elija una opcion: \n 1-Sumar \n 2-Restar \n 3-Multiplicar \n 4-Dividir \n 5-Salir"))
}
alert("Gracias!!")