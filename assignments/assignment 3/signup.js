let username = document.querySelector("#username")

let email = document.querySelector("#email")

let contact = document.querySelector("#contact")

let password = document.querySelector("#password")

let signupBtn = document.querySelector("#signupBtn")

let message = document.querySelector("#message")


signupBtn.addEventListener("click", function(){

    let user = {

        username: username.value,

        email: email.value,

        contact: contact.value,

        password: password.value

    }

    localStorage.setItem("userData", JSON.stringify(user))

    message.textContent = "Signup Successful"

})