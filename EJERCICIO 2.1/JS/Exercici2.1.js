function Calcular () {

    let x = document.getElementById("preu").value;
    let y = document.getElementById("comensals").value;


    let total = ( x / y ).toFixed(2);
    document.getElementById("boton").focus;

    document.getElementById("output").innerHTML = `Heu de pagar ${total} cada persona`;

    
}