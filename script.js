function resetPassword(){

    let email = document.getElementById("email").value;

    let message = document.getElementById("message");

    if(email === ""){

        message.style.color = "red";
        message.innerHTML = "Please enter your email";

    }

    else{

        message.style.color = "green";
        message.innerHTML =
        "Password reset link sent successfully!";

    }

}