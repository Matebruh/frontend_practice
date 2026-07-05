let button = document.querySelector(".przycisk")
let naglowek = document.querySelector("h2")

let span_email = document.querySelector(".email_error")
let span_password = document.querySelector(".password_error")
let span_confirm_password = document.querySelector(".password_confirm_error")
let span_equal_password = document.querySelector(".span_equal_password_error")

console.log(button)
console.log(naglowek)

const zmiana_naglowka = (tekst) => {
    naglowek.textContent = tekst
}

button.addEventListener("click", () => {zmiana_naglowka("cos innego")})

console.log(naglowek)


let wynik = document.querySelector(".private_info")
let submit_btn = document.querySelector(".send_info")

const show_inputs = (event) => {
    event.preventDefault()
    let email = document.getElementById("type_email").value
    let password = document.getElementById("type_password").value
    let confirm_password = document.getElementById("confirm_password").value

    let validation_result = check_validate(email, password, confirm_password)

    if (validation_result) {
        return
    }

    clear_error_msg()

    console.log("test")

    naglowek.innerHTML = `${email}, ${password}, ${confirm_password}`
}

const check_validate = (email, password, confirm_password) => {
    let isError = false
    
    if (!email) {
        isError = true

        span_email.innerHTML = "Pole email nie może być puste"
    }

    if (!password) {
        isError = true

        span_password.innerHTML = "Pole hasła nie może być puste"
    }

    if (!confirm_password) {
        isError = true

        span_confirm_password.innerHTML = "Pole potwierdzenia hasła nie może być puste"
    }

    if (password != confirm_password) {
        isError = true

        span_equal_password.innerHTML = "Pola haseł muszą być takie same"
    }

    return isError
}

const clear_error_msg = () => {
    span_email.innerHTML = ""
    span_password.innerHTML = ""
    span_confirm_password.innerHTML = ""
    span_equal_password.innerHTML = ""
}

submit_btn.addEventListener("click", show_inputs)