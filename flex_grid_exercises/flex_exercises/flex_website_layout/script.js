let f = 5
console.log(f)
const liba = 10

let num2 = 50

let lista = [3,5,3]

//for (let i=0;i<3;i++) {
//    console.log(lista[i])
//}
//
//lista.forEach(element => {
//    console.log(element)
//});
//
//for (const item of lista) {
//    console.log(item)
//}

const person = {
    name: "Miłosz",
    age: 17,
    isAdult: false
}

const {name, age, isAdult} = person

console.log(name)


function sayHello() {
    console.log("hello")
    let num = 4
    console.log(num2)
}

sayHello()

const introduce = (nazwa) => {
    console.log(`czesc ${nazwa}`)
}

introduce("Mariusz")

let tab = [4,2,9,10]

const biggest = (num) => {
    let highest = 0
    num.forEach(element => {
        if (element > highest) {
            highest = element
        }
    });
    return highest
}

let nazwa = biggest(tab)
console.log(nazwa)

let tablica = [2,2,2,2]

const avgart = (tab) => {
    let suma = 0
    tab.forEach(element => {
        suma += element
    });
    let srednia = suma / tab.length
    return srednia
}

let wynik = avgart(tablica)
console.log(wynik)


let nameofsome = "1"

let sum = Number(nameofsome) + 2

console.log(sum)

let jajko = 9.543789435789289347293748293

const round = (num) => {
    let convert = num.toFixed(2)

    console.log(`${convert} zł`)
}

round(jajko)

let random = Math.floor(Math.random()*1000)

console.log(random)



console.log(Number.isNaN(NaN))

console.log(Math.max(...tab))
console.log(...tab)

let tekst = "      tuyieowutirey wutyreituweriyu yiwterwui oyhud fghkjs"
console.log(tekst[2])

console.log(tekst.toUpperCase())
console.log(tekst.toLowerCase())
console.log(tekst.includes("uio"))
console.log(tekst.slice(0,5))
console.log(tekst.length)
console.log(tekst.trim().length)

let slowo = "pies"

const reverse_text = (string) => {
    let wynik = ""
    for (let i=string.length-1;i>=0;i--) {
        wynik += string[i]
    }
    console.log(wynik)
    console.log(string.split("").reverse().join(""))
}

reverse_text(slowo)

//const reverse = (string) => {
//    string.forEach(litera => {
//        let wynik = "" 
//        ostatnia_litera = string.length
//        wynik += string[ostatnia_litera]
//        ostatnia_litera -= 1
//    });
//    console.log(wynik)
//}
//
//reverse(slowo)

let tab2 = [432,34,21,4]

console.log(tab2.length)
console.log(tab2.includes(34))
tab2.push(45)
console.log(tab2)
tab2.pop()
console.log(tab2)
console.log(tab2.splice(0,2))

let zmienna = tab2.some(element => element == 21)
console.log(zmienna)

let zmienna2 = tab2.every(element => element == 21)
console.log(zmienna2)

let nowatab = [432,15,65,7,6]

console.log([432,15,65,7,6].at(0))

console.log(nowatab.indexOf(15))