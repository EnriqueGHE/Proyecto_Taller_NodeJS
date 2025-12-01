window.onload = init;
function init() {
    if (!localStorage.getItem("token")) {
        document.querySelector('.btn-secondary').addEventListener('click', function () {
            window.location.href = 'login.html';
        });

        document.querySelector('.btn-primary').addEventListener('click', signin);

    } else {
        window.location.herf = "pokedex.html";
    }
}


function signin() {
    var name = document.getElementById("input-name").value;
    var mail = document.getElementById("input-mail").value;
    var pass = document.getElementById("input-password").value;

    console.log(mail, pass);

    axios ({
        method: 'post',
        url: 'http://localhost:3000/user/login',
        data: {
            username: mail,
            password: pass
        }
    }).then(function(res){
        console.log(res);
        alert("Registro exitoso")
        window.location.herf = "login.html";
    }).catch(function(err){
        console.log(err);
    })
}