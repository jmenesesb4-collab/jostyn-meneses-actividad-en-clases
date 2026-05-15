alert('Hola Mundo con js')
            const txt_numero = document.getElementById('txt-numero')
            const btn_verificar = document.getElementById('btn-verificar')
            const txt_respuesta = document.getElementById('txt-respuesta')

            btn_verificar.addEventListener('click', function(e){
                //<!-- alert('diste click') -->
                const numero = parseInt(txt_numero.value)
                const respuesta= get_es_primo(numero)

                if(respuesta){
                    txt_respuesta.value= 'el numero es primo'
                }else{
                    txt_respuesta.value= 'no es primo'
                }
            })

            function get_es_primo(numero){
    if (numero <= 1) {
        return false; // 0 y 1 no son primos
    }
    for (let i = 2 ; i < numero; i++){
        if (numero % i === 0 ){
            return false;
        }
    }
    return true;
}