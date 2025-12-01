window.onload = init;

function init() {
    if (!localStorage.getItem("token")) {
        document.querySelector('.btn-secondary').addEventListener('click', function(){
            window.location.href = 'sig-in.html';
        });

        document.querySelector('.btn-primary').addEventListener('click', login);

    }
    else{
        window.location.href = "empleados.html";
    }
}


function login() {
    var username = document.getElementById("input-username").value;
    var pass = document.getElementById("input-password").value;

    axios({
        method: 'post',
        url: 'http://localhost:3000/user/login',
        data: {
            user_name: username,
            user_password: pass
        }
    }).then (function (res) {
        if (res.data.code === 200){
            localStorage.setItem("token", res.data.token);
            window.location.href = "empleados.html";
        }
        else {
            alert("Usuario y/o contraseña incorrectos");
        }
    }).catch(function (err) {
        console.log(err);
        alert("Error al intentar iniciar sesión.");
    })
}

