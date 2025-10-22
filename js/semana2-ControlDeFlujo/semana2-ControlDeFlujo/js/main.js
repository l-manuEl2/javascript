// let validar = false 

// if(validar) {
//     console.log("Variable verdadera")
// }

let fruta = "melon"
let mes = "enero"
let edad = 18

// if(fruta == "frutilla") {
//     console.log("Me parece que estamos en primavera")
// } else if(fruta == "mandarina") {
//     console.log("Me parece que es otoño")
// } else {
//     console.log("Puede ser otra estacion del año")
// }


// OR ||
// if(mes == "enero" || fruta == "melon") {
//     console.log("Puede ser verano")
// }

// AND &&
// if(fruta == "melon" && (mes == "diciembre" || mes == "enero" || mes == "febrero" || mes == "marzo")) {
//     console.log("Confirmado, es verano")
// }


// >< mayor/menor
// if(edad >= 18) {
//     console.log("Podes ingresar a la vinoteca")
// } else {
//     console.log("Sos menor, no podes ingresar")
// }



// FOR

// for("desde"; "hasta"; "actualizacion") {
//     // bloque de codigo a ejecutar
// }

// for(let i=1; i<=10; i++) {
//     console.log(i)
// }

// let numero = parseInt(prompt("Ingrese la tabla de multiplicar que desee"))

// for(let i=1; i<=15; i++) {
//     let resultado = i*numero
//     console.log(numero+"x"+i+"="+resultado)
// }

// console.log("Cuenta regresiva")
// for(let i=10; i>=1; i--) {
//     console.log(i)
//     if(i==2) {
//         console.log("Error, abortamos el despegue")
//         break
//     }
//     if(i==1) {
//         console.log("Despegue!")
//     }
// }



// WHILE
// let continuar = true
// while(continuar) {
//     let numero = parseInt(prompt("Ingrese la tabla de multiplicar que desee"))

//     for(let i=1; i<=5; i++) {
//         let resultado = i*numero
//         console.log(numero+"x"+i+"="+resultado)
//     }

//     let confirmacion = prompt("Desea realizar otra consulta? (si/no)").toLowerCase()
//     if(confirmacion == "no") {
//         continuar = false
//         console.log("Gracias!!")
//     }
// }


// SWITCH-CASE

let continuar = true 
while(continuar) {
    let menu = parseInt(prompt("Ingrese 1 para ver su cuenta, 2 para extraccion, 3 para deposito, otro numero para salir"))

    switch(menu) {
        case 1:
            console.log("Saldo actual: $700.000")
            break
        case 2:
            console.log("Limite de extraccion: $50.000")
            break
        case 3:
            console.log("Limite de deposito: $100.000")
            break
        default:
            console.log("Opcion incorrecta")
    }

    let confirmacion = prompt("Desea realizar otra consulta? (si/no)").toLowerCase()
    if(confirmacion == "no") {
        continuar = false
        console.log("Retire su tarjeta")
    }
}
