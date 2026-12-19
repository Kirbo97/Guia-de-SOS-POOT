/* ************************************************************** */
/*  Funciones para desplazar el contenido de la caja por botones  */
/* ************************************************************** */

// Función para desplazar el contenido de la caja de personajes
function Scrollbutton(tip_bot,tip_Scroll){ 
    var caja;
    var salto_móvil;
    var salto_comp;

    if (tip_Scroll==="Scroll_aldeanos"){
        caja = document.getElementById("boxsort");
        salto_móvil = 181;
        salto_comp = 260.05;
    }


    if (tip_Scroll==="Scroll_DLC"){
        caja = document.getElementById("boxsort_Aldeano_DLC");
        salto_móvil = 270;
        salto_comp = 325;
    }


    if (caja) { desplazar(tip_bot, caja, salto_móvil, salto_comp); }
}

// Función para el desplazamiento del contenido de la caja
function desplazar(tip_bot, caja, salto_móvil, salto_comp) {

    var anchoVentana = window.innerWidth;
        
    if (anchoVentana <= 980) { // desplazamiento para cuando es  el mobile
        if (tip_bot === 'arriba') {
            caja.scrollTop -= salto_móvil;
        } else if (tip_bot === 'abajo') {
            caja.scrollTop += salto_móvil;
        }
            
    } else if (anchoVentana > 980) { // desplazamiento para cuando es la computadora
        if (tip_bot === 'arriba') {
            caja.scrollTop -= salto_comp;
        } else if (tip_bot === 'abajo') {
            caja.scrollTop += salto_comp;
        }   
    }
}  

var currentTable = 1;
// Función para mostrar el contenido adecuado según la procesadora seleccionada (Sección de Victor)
function ScrollbuttonVictor(direction) {
    // Ocultar la tabla actual
    document.getElementById('tv' + currentTable).style.display = 'none';
    
    // Cambiar la tabla según la dirección del scroll
    if (direction === 'arriba' && currentTable > 1) {
        currentTable--; // Si es hacia arriba, ir a la tabla anterior
    } else if (direction === 'abajo' && currentTable < 9) {
        currentTable++; // Si es hacia abajo, ir a la siguiente tabla
    }
    
    // Mostrar la nueva tabla
    document.getElementById('tv' + currentTable).style.display = 'table';
}

var Tablarecom = 1;
// Función para mostrar el contenido adecuado según la procesadora seleccionada (Sección de recompensa)
function ScrollbuttonRecom(direc) {
    // Ocultar la tabla actual
    document.getElementById('tr' + Tablarecom).style.display = 'none';
    var lis="";
    
    // Cambiar la tabla según la dirección del scroll
    if (direc === 'arriba' && Tablarecom > 1) {
        Tablarecom--; // Si es hacia arriba, ir a la tabla anterior
    } else if (direc === 'abajo' && Tablarecom < 40) {
        Tablarecom++; // Si es hacia abajo, ir a la siguiente tabla
    }

    // Cambia el nombre de la lista
    if (Tablarecom > 9) { lis="Lista "; } else if (Tablarecom < 10) { lis="Lista 0"; }
    document.getElementById("header1").innerText = lis+Tablarecom;

    // Mostrar la nueva tabla
    document.getElementById('tr' + Tablarecom).style.display = 'table';
}

var cant_cult_Setas = 1;
var cant_cult_Cosechas = 1;
var cant_cult_Arboles = 1;
var cant_cult_Flores = 1;
// Función para mostrar el contenido adecuado según la procesadora seleccionada (Sección de Victor)
function ScrollbuttonCultivos(direction) {

    var separador = direction.split(",");

    if(separador[1]=='cs'){
        // Ocultar la tabla actual
        document.getElementById(separador[1] + cant_cult_Setas).style.display = 'none';
        
        // Cambiar la tabla según la dirección del scroll
        if (separador[0] === 'arriba' && cant_cult_Setas > 1) {
            cant_cult_Setas--; // Si es hacia arriba, ir a la tabla anterior
        } else if (separador[0] === 'abajo' && cant_cult_Setas < 2) {
            cant_cult_Setas++; // Si es hacia abajo, ir a la siguiente tabla
        } else if (separador[0] === 'abajo' && cant_cult_Setas == 2) { 
            cant_cult_Setas=1; // Si llega al final vuelve al inicio
        }

        // Mostrar la nueva tabla
        document.getElementById(separador[1] + cant_cult_Setas).style.display = 'table';

    } else if(separador[1]=='ca'){
        // Ocultar la tabla actual
        document.getElementById(separador[1] + cant_cult_Arboles).style.display = 'none';
        
        // Cambiar la tabla según la dirección del scroll
        if (separador[0] === 'arriba' && cant_cult_Arboles > 1) {
            cant_cult_Arboles--; // Si es hacia arriba, ir a la tabla anterior
        } else if (separador[0] === 'abajo' && cant_cult_Arboles < 4) {
            cant_cult_Arboles++; // Si es hacia abajo, ir a la siguiente tabla
        } else if (separador[0] === 'abajo' && cant_cult_Arboles == 4) { 
            cant_cult_Arboles=1; // Si llega al final vuelve al inicio
        }

        // Mostrar la nueva tabla
        document.getElementById(separador[1] + cant_cult_Arboles).style.display = 'table';
    } else if(separador[1]=='cf'){
        // Ocultar la tabla actual
        document.getElementById(separador[1] + cant_cult_Flores).style.display = 'none';
        
        // Cambiar la tabla según la dirección del scroll
        if (separador[0] === 'arriba' && cant_cult_Flores > 1) {
            cant_cult_Flores--; // Si es hacia arriba, ir a la tabla anterior
        } else if (separador[0] === 'abajo' && cant_cult_Flores < 4) {
            cant_cult_Flores++; // Si es hacia abajo, ir a la siguiente tabla
        } else if (separador[0] === 'abajo' && cant_cult_Flores == 4) { 
            cant_cult_Flores=1; // Si llega al final vuelve al inicio
        }

        // Mostrar la nueva tabla
        document.getElementById(separador[1] + cant_cult_Flores).style.display = 'table';
    } else if(separador[1]=='cc'){
        // Ocultar la tabla actual
        document.getElementById(separador[1] + cant_cult_Cosechas).style.display = 'none';
        
        // Cambiar la tabla según la dirección del scroll
        if (separador[0] === 'arriba' && cant_cult_Cosechas > 1) {
            cant_cult_Cosechas--; // Si es hacia arriba, ir a la tabla anterior
        } else if (separador[0] === 'abajo' && cant_cult_Cosechas < 8) {
            cant_cult_Cosechas++; // Si es hacia abajo, ir a la siguiente tabla
        } else if (separador[0] === 'abajo' && cant_cult_Cosechas == 8) { 
            cant_cult_Cosechas=1; // Si llega al final vuelve al inicio
        }

        // Mostrar la nueva tabla
        document.getElementById(separador[1] + cant_cult_Cosechas).style.display = 'table';
    }
}

/* *********************************************************** */
/*  Funciones para que aparezca el scroll cuando sea necesario  */
/* *********************************************************** */

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".cont_obj_regalo").forEach(contenedor => {
        const objetos = contenedor.querySelectorAll(":scope > div");

        if (objetos.length > 22) {
            contenedor.classList.add("scroll-container_reg");
        } else {
            contenedor.classList.remove("scroll-container_reg");
        }
    });
});

/* ****************************************************** */
/*  Funciones para editar la tabla acorde de la estación  */
/* ****************************************************** */

function cambiarTemporada(num){ cambiar(num,0); }

function cambiarTemporada_mascota(num){ cambiar(num,1); }

function cambiar_lista(num,x){ cambiar_pag_peces(num,1,x); }

function cambiar(num,i){
    let encabezado = document.getElementById("estación");
    let titulo = document.getElementById("TituloEstación");

    for(i;i<=4;i++){ document.getElementById("calendario"+i).style.display="none"; }
    document.getElementById("calendario"+num).style.display="block";

    if(num==1){ // primavera 
        encabezado.style.backgroundColor="#84f16e"; 
        titulo.textContent="Calendario de Primavera";
    } 

    if(num==2){ // verano
        encabezado.style.backgroundColor="#f2e88c";
        titulo.textContent="Calendario de Verano"; 
    }

    if(num==3){  // otoño
        encabezado.style.backgroundColor="#f7b05f"; 
        titulo.textContent="Calendario de Otoño"; 
    }

    if(num==4){  // invierno
        encabezado.style.backgroundColor="#7ed1f5"; 
        titulo.textContent="Calendario de Invierno"; 
    }
}

function cambiar_pag_peces(num,i,x) {
    let lista_objeto = document.getElementById("lista" + num);

    // Si ya está visible, ocultarla
    if (lista_objeto.style.display === "block") {
        lista_objeto.style.display = "none";
        return;
    }

    // Ocultar todas las listas
    for(i;i<=x;i++){ 
        if(num > 4 && x==3){
            document.getElementById("lista"+(i+4)).style.display="none"; 
        } else if(num < 5 && x==4) {
            document.getElementById("lista"+i).style.display="none";
        }
    }

    // Mostrar la seleccionada
    lista_objeto.style.display = "block";
}

// Función para cerrar el dialog
function cerrarDialog(tip) { 

    // Valida cual sección estoy para cerrar los details que se quedaron abierto
    if(tip==='PRO9'){
        var arreglo = ['cultNorma','cultMuta','flores']

        for(var i = 0; i < arreglo.length; i++){
            var details = document.getElementById(arreglo[i]);
            if (details) { details.removeAttribute('open'); }
        }
    } 

    document.getElementById(tip).close(); 
}
        
// Función para mostrar el contenido adecuado según la procesadora seleccionada
function mostrarContenido(tipo) {

    var valido = tipo.includes(',');

    var dialog;
        
    if (valido === true) {
        // Ocultar todos los contenidos primero
        var contenidos = document.querySelectorAll('.ocultar');
    
            contenidos.forEach(function(contenido) { contenido.style.display = 'none'; });
            
        let partes = tipo.split(","); // creo un arreglo a partir de la frase (cada carácter tendrá su propia celda) para cambiar las casillas requeridas
            
        // Mostrar el contenido correspondiente al tipo de procesadora
        if (partes[0] === 'normal') {
            document.querySelectorAll('.contenidoNormal').forEach(function(contenido) { contenido.style.display = 'block'; });
            document.querySelectorAll('.cantidadNormal').forEach(function(cantidad) { cantidad.style.display = 'block'; });
        } else if (partes[0] === 'gigante') {
            document.querySelectorAll('.contenidoGigante').forEach(function(contenido) { contenido.style.display = 'block'; });
            document.querySelectorAll('.cantidadGigante').forEach(function(cantidad) { cantidad.style.display = 'block'; });
        }
    
        dialog = document.getElementById(partes[1]);
        
    }// else { dialog = document.getElementById(tipo); }

    dialog.showModal();
}   

// Función para calcular y ajustar el ancho de los dialog que contiene los eventos (Sección de eventos de los personajes)
function Cal_tabla(tip_lis_btn) {

    // Obtener el ancho de la ventana
    var anchoVent = window.innerWidth;

    // Obtener el dialog
    var dialog = document.getElementById(tip_lis_btn);

    var tam_dialog=dialog.scrollWidth;

    // Si el ancho de la ventana es menor o igual a 980px y el ancho de la tabla es mayor a 810px
    if(anchoVent <= 980){
        if(tam_dialog>810){
            dialog.style.width = '900px';  // Ajustar el ancho a 900px
        } 
    } else {
        // Eliminando cualquier valor de width especificado en el estilo en línea
        dialog.style.removeProperty('width');
    }
}

// Función para calcular y ajustar el ancho de los dialog que contiene los eventos (Sección de eventos de los personajes)
function Cal_intro(tip_intr) {

    // Obtener el ancho de la ventana
    var anchoVent = window.innerWidth;
    
    // Obtener el id del div
    var div_intro = document.getElementById(tip_intr);

    // Si el ancho de la ventana es menor o igual a 980px y el ancho de la tabla es mayor a 810px
    if(anchoVent <= 980){
        div_intro.style.width = '50em';  // Ajustar el ancho a 900px
    } else {
        if (tip_intr=="h11"){
            div_intro.style.width = '59em';
        } else {
            div_intro.style.width = '56em';
        }
    }
} 

// Verificar si el archivo actual esta dentro de la ruta de "Personajes"
if (window.location.pathname.includes("Personajes/")) {

    // Definir el array con los valores de los ids
    var estado = ["fascina", "encanta", "gusta"];

    // Obtener el ancho de la ventana
    var TipoVent = window.innerWidth;

    // valido si la pagina en la que estoy es una que no tiene tabla de regalos porque si no lo tiene termina el proceso
    if(window.location.pathname.includes("/jugador") || window.location.pathname.includes("/Espíritu") || window.location.pathname.includes("/Duendes") ){ 
        var repetir=0; 
    } else { var repetir=3; }
 
    // Recorrer todos los elementos <th> encontrados
    for (var i = 0; i < repetir; i++) {

        // Obtener el elemento <div> con id "regalos"
        var elemento = document.getElementById("regalos"+ (i + 1));

        // Si el ancho de la ventana es menor o igual a 980px y el ancho de la tabla es mayor a 810px (Mobile)
        if(TipoVent <= 980) { var num =  3272; } else { var num =  3282; }

        
        // Si la altura del div es menor a 2587px añadirá una clase pero si lo supera añadirá dos clases
        if (elemento.offsetHeight <= num) { 
            elemento.classList.add('cont_obj_regalo');
        } else {
            elemento.classList.add('cont_obj_regalo','scroll-container_reg'); 
        }

        // Obtener el elemento <th> con id "estado"
        var thElement = document.getElementById("estado" + (i + 1));

        // Obtener el elemento <div> con id de lo que esta en el arreglo
        var thdiv = document.getElementById(estado[i]);

        // Si la altura es igual a 135px, Ajusta el valor del margen superior del <div> según lo necesites
        if (thElement.offsetHeight <= 135) { thdiv.style.marginTop = "20px"; }
    }
}   