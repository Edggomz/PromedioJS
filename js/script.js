//Nota minima para aprobar 
const notaMinima = 5.5;
//Referencia hacia elementos html
const txtNombre = document.getElementById("txtNombre")
const txtNota1 = document.getElementById("txtNota1")
const txtNota2 = document.getElementById("txtNota2")
const txtNota3 = document.getElementById("txtNota3")
const btnCalcular = document.getElementById("btnCalcular")
const resultado = document.getElementById("resultado")
// Funcion para calcular el promedio
function calcularPromedio() {
    //Obtener valores de campos
    let nombre = txtNombre.value.trim();
    let nota1 = parseFloat(txtNota1.value);
    let nota2 = parseFloat(txtNota2.value);
    let nota3 = parseFloat(txtNota3.value);
    let nota4 = parseFloat(txtNota4.value);
    //validacion sencilla
    if (nombre == "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)||isNaN(nota4)) {
        resultado.innerHTML = `
        <div class="alert alert-danger">
            Complete todos los campos correctamente
        </div>
        `;
return; //evita que el codigo siga ejecutandose.

    }
    const promedio = (nota1 + nota2 + nota3 + nota4)/ 4;
    let estado = promedio >= notaMinima ? "Aprobado" : "Reprobado" //Operador Ternario

// escoger el color del resultado 
    
   /*
    if (promedio >= notaMinima {
                 estado = "Aprobado";
    } else {
             estado = "Reprobado;
    }
    } */


   //Mostramos el resultado al Usuario
   //Inyectamos el codigo dentro del Div "resultado"

    let color;
    if(estado== "Aprobado") color = "success";
    else color = "danger";
    resultado.innerHTML = `
    <div class="card border${color}">
        <div class="card-header bg-${color} text-white">
            Resultado
        </div>
        <div class="card-body">
            <p>El estudiante ${nombre} tiene un promedio de ${promedio.toFixed(2)} Por lo tanto se ecuentra en estado ${estado}.</p>
        </div>
    </div>
    `;
}

//Agregamos el Event Listener para que el boton ejecute la funcion al recibir el Click
btnCalcular.addEventListener("click", calcularPromedio);
