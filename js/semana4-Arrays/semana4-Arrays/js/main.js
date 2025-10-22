// const jugador1 = "messi"
// const jugador2 = "dibu martinez"
// const jugador3 = "cuti romero"
// const jugador4 = "lautaro martinez"
// const jugador5 = "julian alvarez"

// const jugadores = ["messi", "dibu martinez", "cuti romero", "lautaro martinez", "julian alvarez"]
// console.log(jugadores)
// console.log(jugadores[3])
// console.log(jugadores.length)

// for-of unicamente para recorrer arrays -- NO FOREACH, NO FOR-IN, NO FOR&LENGTH
// for (const jugador of jugadores) {
//     // console.log(jugador)
//     console.log("Nombre: "+jugador)
// }


// .push() --> Coloca un elemento nuevo al final del array
// jugadores.push("dybala")

// .unshift() --> Coloca un elemento nuevo al inicio del array
// jugadores.unshift("paredes")

// .pop() --> Quita el ultimo elemento del array
// jugadores.pop()

// .shift() --> Quita el primer elemento del array
// jugadores.shift()

// .includes() --> Busca un elemento y devuelve T o F segun si encuentra o no
// console.log(jugadores.includes("dybala"))

//.indexOf() --> Busca un elemento y devuelve su indice si lo encuentra, si no lo encuentra, -1
// console.log(jugadores.indexOf("paredes")) 

// .sort() --> Ordena el array alfabeticamente
// jugadores.sort()

// .reverse() --> Invierte el orden del array
// jugadores.reverse()
// jugadores.sort().reverse()
// console.log(jugadores)

// .join() --> Coloca un string entre medio de los elementos del array
// console.log(jugadores.join(" / "))


// .splice()
// jugadores.splice(2, 0, "tagliafico")
// console.log(jugadores)

// HASTA ACÁ LA ENTREGA, OBJETOS NO



// OBJETOS

// Esmalte de lourdes: transparente, envase de vidrio, envase plateado, 13ml, dura 24 meses, Sally Hansen, es homgeneo
// propiedad: valor

// const esmalte = {
//     marca: "Sally Hansen",
//     color: "transparente",
//     materialEnvase: "vidrio",
//     colorEnvase: "plateado",
//     capacidad: 13,
//     duracion: 24,
//     homogeneo: true,
// }

// console.log(esmalte)

// const jugadores = ["messi", "dibu martinez", "cuti romero", "lautaro martinez", "julian alvarez"]

// const jugador1 = {
//     nombre: "messi",
//     posicion: "delantero",
//     dorsal: 10
// }
// const jugador2 = {
//     nombre: "dibu martinez",
//     posicion: "arquero",
//     dorsal: 23
// }
// const jugador3 = {
//     nombre: "cuti romero",
//     posicion: "defensor",
//     dorsal: 13
// }
// const jugador4 = {
//     nombre: "lautaro martinez",
//     posicion: "delantero",
//     dorsal: 22
// }
// const jugador5 = {
//     nombre: "julian alvarez",
//     posicion: "delantero",
//     dorsal: 9
// }

// const jugadores = [jugador1, jugador2, jugador3, jugador4, jugador5]
// console.log(jugadores)