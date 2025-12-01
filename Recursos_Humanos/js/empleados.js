window.onload = init;
var headers = {};
var url = "http://localhost:3000";

function init() {
    if(localStorage.getItem("token")){
        headers = {
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        }
        loadEmpleados();
    }
    else{
        window.location.href = "login.html";
    }
}

function loadEmpleados() {
    axios.get(url+"/empleados", headers)
        .then(function(res){
            console.log(res);
            displayEmpleados(res.data.message);
        }).catch(function(err){
        console.log(err);
        alert("Error al cargar empleados. El token puede ser inválido o expirado.");
    })
}

function displayEmpleados(empleados){
    body.innerHTML = '<h2>Lista de Empleados</h2>';

    for(var i = 0; i < empleados.length; i++){
        body.innerHTML += `
            <div>
                <h4>${empleados[i].nombre} ${empleados[i].apellidos}</h4>
                <p>Teléfono: ${empleados[i].telefono}</p>
                <p>Correo: ${empleados[i].correo}</p>
            </div>
            <hr>
        `;
    }
}