function calcular(operacion) {
const num1 = parseFloat(document.getElementById('calcNum1').value) || 0;
const num2 = parseFloat(document.getElementById('calcNum2').value) || 0;
const resultado = document.getElementById('calcResult');
let resultadoOperacion;
let simbolo;
switch(operacion) {
case 'suma':
resultadoOperacion = num1 + num2;
simbolo = '+';
break;
case 'resta':
resultadoOperacion = num1 - num2;
simbolo = '-';
break;
case 'multiplicacion':
resultadoOperacion = num1 * num2;
simbolo = '×';
break;
case 'division':
if (num2 === 0) {
resultadoOperacion = "Error: división por cero";
simbolo = '÷';
} else {
resultadoOperacion = num1 / num2;
simbolo = '÷';
}
break;
default:
resultadoOperacion = 0;
simbolo = '?';
}
resultado.innerHTML = ` <strong>Cálculo:</strong> ${num1} ${simbolo} ${num2} = <span
style="color:#2c3e50">${resultadoOperacion}</span>
`;
}