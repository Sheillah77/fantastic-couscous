let loginEmail = document.querySelector("#loginEmail")

let loginPassword = document.querySelector("#loginPassword")

let loginBtn = document.querySelector("#loginBtn")

let loginMessage = document.querySelector("#loginMessage")


loginBtn.addEventListener("click", function(){

    let savedUser = JSON.parse(localStorage.getItem("userData"))

    if(
        loginEmail.value === savedUser.email &&
        loginPassword.value === savedUser.password
    ){

        loginMessage.textContent = "Login Successful"

    }

    else{

        loginMessage.textContent = "Wrong Email or Password"

    }

})