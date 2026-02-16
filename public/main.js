document.getElementById('btnCalcular').addEventListener('click', () => {
    const peso = document.getElementById('peso').value;
    const altura = document.getElementById('altura').value;

    if (!peso || !altura || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Por favor ingresa valores válidos para peso y altura');
        return;
    }

    const imc = peso / (altura * altura);
    let estatus = '';
    let clase = '';

    if (imc < 18.5) {
        estatus = 'Bajo peso';
        clase = 'bajo-peso';
    } else if (imc < 25) {
        estatus = 'Peso normal';
        clase = 'peso-normal';
    } else if (imc < 30) {
        estatus = 'Sobrepeso';
        clase = 'sobrepeso';
    } else {
        estatus = 'Obesidad';
        clase = 'obesidad';
    }

    const resultadoInput = document.getElementById('IMC');
    const estatusInput = document.getElementById('estatus');
    
    resultadoInput.value = imc.toFixed(2);
    estatusInput.value = estatus;
    
    resultadoInput.className = clase;
    estatusInput.className = clase;
});

document.getElementById('btnLimpiar').addEventListener('click', () => {
    document.getElementById('peso').value = '';
    document.getElementById('altura').value = '';
    document.getElementById('IMC').value = '';
    document.getElementById('estatus').value = '';
    document.getElementById('IMC').className = '';
    document.getElementById('estatus').className = '';
});