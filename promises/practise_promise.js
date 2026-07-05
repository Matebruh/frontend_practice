const get_movies = async(page) => {
    let api_url = `https://example.com/api/${page}`

    try {
        let response = await fetch(`${api_url}/TopMovies`)
        if(!response.ok) {
            throw new Error("Wystąpił błąd HTTP: " + response.status)
        }

        let data = await response.json()
        return data
    }
    catch (error) {
        console.log("Wystąpił błąd: " + error)
    }
}