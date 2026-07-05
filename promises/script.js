const zamow_pizza = (skladnik) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (skladnik == "ananas") {
                reject("Błąd pizzy z ananasem nie robimy")
            }
            else {
                resolve(`Twoja pizza z ${skladnik} jest gotowa`)
            }
        },2000)
    })
}

zamow_pizza("ananas")
.then((wynik) => console.log(wynik))
.catch((blad) => console.log(blad))
.finally(() => console.log("Obsługa zamówienia zakończona"))

const api_elems = (page) => {
    let api_url = `https://www.episodate.com/api/most-popular?page=${page}`

    fetch(`${api_url}/getTop`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Błąd sieci")
        }

        return response.json()
    })
    .then(data => console.log(data))
    .catch(error => console.error(error))
    .finally(() => console.log("Koniec"))
}

api_elems(1)

const get_movies = async(page) => {
    let api_url = `https://www.episodate.com/api/most-popular?page=${page}`
    try {
        let res = await fetch(`${api_url}/getTop`)
        if (!res.ok) {
            throw new Error("error")
        }

        let data = await res.json()
        return data
    }
    catch (error) {
        console.log("Wystąpił problem z pobieraniem: " + error)
    }
}

let cont1 = document.getElementById("cont1")
let search_btn = document.getElementById("search_btn")

let movies = []
let all_movies = []

const render_movies = async() => {
    let result = await get_movies(2)
    all_movies = result.tv_shows
    movies = [...all_movies]

    cont1.innerHTML = ""
    movies.forEach((movie) => {
        cont1.innerHTML += `
            <div class="movies">
                <h2>${movie.start_date}</h2>
                <img src="${movie.image_thumbnail_path}" alt="${movie.name}">
                <h2>${movie.name}</h2>
            </div>
        `
    })

}
render_movies()

let search = document.getElementById("search")

const search_name = () => {
    let search_val = search.value
    movies = all_movies.filter(item => item.name.trim().toLowerCase().includes(search_val))

    console.log(movies)

    render_filtered()
}

const render_filtered = () => {
    cont1.innerHTML = ""

    movies.forEach((movie) => {
        cont1.innerHTML += `
            <div class="movies">
                <h2>${movie.start_date}</h2>
                <img src="${movie.image_thumbnail_path}" alt="${movie.name}">
                <h2>${movie.name}</h2>
            </div>
        `
    })
}

search_btn.addEventListener("click", search_name)