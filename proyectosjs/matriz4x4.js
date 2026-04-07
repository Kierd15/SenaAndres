/*a = []
a.push([])
a[0].push(5)
a[0].push(10)
a[0].push(15)
a.push([])
a[1].push(20)
a[1].push(25)
a[1].push(30)

for (f of a) {
    for (c of f) {
        console.log(c)
    }
    console.log("---")
}

console.log(a)
matriz = []

for (let f = 0; f < 4; f++) {
    matriz.push([])
    for (let c = 0; c < 4; c++) {
        matriz[f].push(Math.random() * 100)
        console.log(matriz[f][c])
    }
}

console.log(matriz)

a = []

do {
    a[0] = (Math.random() * 100)
    a.push([])
    a[1] = (Math.random() * 100)
    a.push([])
    a[2] = (Math.random() * 100)
    a.push([])
    a[3] = (Math.random() * 100)
} while (a.length < 4)

for (f of a) {
    for (c of f) {
        console.log(c)
    }
    console.log("---")
}


a = []

for (let a = 0; a < 4; a++) {
    a[0] = (Math.random() * 100)

    a[1] = (Math.random() * 100)

    a[2] = (Math.random() * 100)

    a[3] = (Math.random() * 100)
    for (f of a) {
        for (c of f) {
            console.log(c)
        }
        console.log("---")
    }
}

console.log(a)*/


nf = 4
nc = 4

matriz = []

for (let f = 0; f < nf; f++) {
    matriz.push([])}