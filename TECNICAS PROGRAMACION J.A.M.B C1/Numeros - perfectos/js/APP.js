
const btn_generar = document.getElementById("btn-verificar");
const txt_respuesta = document.getElementById("txt-respuesta");

btn_generar.addEventListener('click', function () {
    txt_respuesta.value = generar_numeros_perfectos();
});

function generar_numeros_perfectos() {
    let primo = 2;
    let primer_perfecto = calcular_perfecto(primo);
    let cadena = primer_perfecto + ', ';

    for (primo = 3; primo <= 7; primo += 2) {
        let numero_perfecto = calcular_perfecto(primo);
        cadena = cadena + numero_perfecto + ', ';
    }

    return cadena;
}
function calcular_perfecto(primo) {
    return (2 ** (primo - 1)) * ((2 ** primo) - 1);
}
