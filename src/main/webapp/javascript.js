let saldo = 0;


// funcion para actualiza el saldo 
function nuevoSaldo() {
    document.getElementById("saldoTexto").innerHTML = "Saldo actual: $" + saldo;
}

//metodo para confirmar el checkbox
function permitido() {
    return document.getElementById("confirmacion").checked;
}
//funcion para mostrar el nombre en el titulo del banco
function nombreCompleto() {
    let nombre = document.getElementById("nombre").value;
    document.getElementById("titulo").innerHTML = nombre;
}



//funcion que nos permite ingresar dinero a nuestro saldo actual
function ingresar() {
    let cantidad = parseFloat(document.getElementById("ingreso").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida");
        return;
    }
	//accion para que nos diga si podemos ingresar o no depende del checkbox si esta selecionado o no
	if (!permitido()) {
	        alert("Debes aceptar las condiciones legales para ingresar dinero.");
	        return;
	    }

    saldo = saldo + cantidad;
    nuevoSaldo();
    document.getElementById("ingreso").value = "";
}

//funcion que nos permite retirar el dinero a nuestro saldo actual

function retirar() {
    let cantidad = parseFloat(document.getElementById("retirar").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida");
        return;
    }

    if (cantidad > saldo) {
        alert("No hay suficiente dinero");
        return;
    }
	//accion para que nos diga si podemos retirar o no depende del checkbox si esta selecionado o no

	if (!permitido()) {
	        alert("Debes aceptar las condiciones para ingresar dinero.");
	        return;
	    }

    saldo = saldo - cantidad;
    nuevoSaldo();
    document.getElementById("retirar").value = "";
}

//funcion que nos permite invertir sobre nuestro saldo actual
function invertir() {
    let cantidad = parseFloat(document.getElementById("inversion").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida");
        return;
    }

    if (cantidad > saldo) {
        alert("No puedes invertir más");
        return;
    }

    let interes = 0;

    if (cantidad < 1000) {
        interes = 0.01;
    } else if (cantidad <= 5000) {
        interes = 0.025;
    }


    let lista = document.getElementById("listaInversion");
    lista.innerHTML = ""; 

    let dinero = cantidad;

    for (let mes = 1; mes <= 12; mes++) {
        dinero = dinero + (dinero * interes);
	
		 lista.innerHTML = lista.innerHTML + "<ol>Mes " + mes + ": €" + dinero + "</ol>";
    }

    document.getElementById("inversion").value = "";
}



