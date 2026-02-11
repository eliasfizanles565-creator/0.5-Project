/* ============================================
    ⚡ PROYECTO 1 - script.js
    Aprendiz: TÚ
    Waifu: Mochi-chan
    Mascota: Shiba bebé
   ============================================ */

// -------------------------------------------------
// PASO 1: ESPERAR A QUE EL HTML ESTÉ COMPLETAMENTE CARGADO
// -------------------------------------------------
// Sin esto, JavaScript buscaría elementos que AÚN NO EXISTEN.
// El navegador lee de arriba a abajo. Si el script está en <head>,
// intentará buscar botones que están en <body>... pero <body> aún no se ha leído.
// 
// DOMContentLoaded = "Cuando el HTML esté completamente cargado y listo".
document.addEventListener('DOMContentLoaded', function() {
    
    // -------------------------------------------------
    // PASO 2: MODO OSCURO/CLARO (EL PRIMER PODER)
    // -------------------------------------------------
    // 1. BUSCAR el botón por su ID
    const botonModo = document.getElementById('btn-modo');
    
    // 2. BUSCAR el body (el cuerpo entero de la página)
    const body = document.body;
    
    // 3. PREGUNTAR: ¿Existe el botón? (por si acaso, programación defensiva)
    if (botonModo) {
        
        // 4. ESCUCHAR: "Cuando hagan CLICK en este botón..."
        botonModo.addEventListener('click', function() {
            
            // 5. CAMBIAR: Añadir o quitar la clase 'modo-oscuro'
            // classList.toggle = "Si la clase existe, la quita. Si no existe, la añade".
            body.classList.toggle('modo-oscuro');
            
            // 6. CAMBIAR EL TEXTO del botón según el modo
            if (body.classList.contains('modo-oscuro')) {
                botonModo.textContent = '☀️'; // Modo oscuro → sol (cambiar a claro)
            } else {
                botonModo.textContent = '🌙'; // Modo claro → luna (cambiar a oscuro)
            }
        });
    }
    
    // -------------------------------------------------
    // PASO 3: MOCHI-CHAN - INTERACCIÓN MÍNIMA
    // -------------------------------------------------
    // 1. BUSCAR la cara de Mochi-chan por su ID
    const caraMochi = document.getElementById('cara-mochi');
    const textoMochi = document.getElementById('texto-mochi');
    
    if (caraMochi && textoMochi) {
        
        // Variable para cambiar mensajes
        let contadorSaludos = 0;
        
        // 2. ESCUCHAR: Cuando hacen CLICK en Mochi-chan
        caraMochi.addEventListener('click', function() {
            contadorSaludos++;
            
            if (contadorSaludos === 1) {
                textoMochi.textContent = '¡Auch! Me hiciste click... 💕';
            } else if (contadorSaludos === 2) {
                textoMochi.textContent = 'Otra vez... ¿te gusto? (◕‿◕)';
            } else if (contadorSaludos === 3) {
                textoMochi.textContent = 'Eres insistente... me gusta ✨';
            } else {
                textoMochi.textContent = 'Siempre vuelves a mí... gracias 💗';
            }
        });
        
        // 3. ESCUCHAR: Cuando pasan el MOUSE por encima
        caraMochi.addEventListener('mouseenter', function() {
            caraMochi.style.transform = 'scale(1.2)';
            textoMochi.textContent = '¿Sí? (◕‿◕)';
        });
        
        // 4. ESCUCHAR: Cuando el MOUSE se va
        caraMochi.addEventListener('mouseleave', function() {
            caraMochi.style.transform = 'scale(1)';
            textoMochi.textContent = 'Vuelve pronto... 💕';
        });
    }
    
    // -------------------------------------------------
    // PASO 4: SHIBA BEBÉ - INTERACCIÓN
    // -------------------------------------------------
    const caraShiba = document.querySelector('.shiba-cara');
    
    if (caraShiba) {
        caraShiba.addEventListener('mouseenter', function() {
            caraShiba.style.transform = 'scale(1.2) rotate(5deg)';
            caraShiba.textContent = '(◖ω◗)'; // Shiba feliz
        });
        
        caraShiba.addEventListener('mouseleave', function() {
            caraShiba.style.transform = 'scale(1) rotate(0deg)';
            caraShiba.textContent = '(ᴖωᴖ)'; // Shiba normal
        });
    }
    
    // -------------------------------------------------
    // PASO 5: LA PRIMERA PISTA (SOLO PARA TI)
    // -------------------------------------------------
    // Mochi-chan no sabe que esto está aquí.
    // Shiba bebé tampoco.
    // Es solo para ti.
    
    console.log('%c🌸 Proyecto 1 completado. Mochi-chan te observa.', 
                'font-size: 16px; color: #ff69b4; font-weight: bold;');
    console.log('%c🐾 Shiba bebé mueve la cola. Está orgulloso.', 
                'font-size: 14px; color: #ffa500;');
    console.log('%c🔍 La primera pista duerme en un comentario...', 
                'font-size: 12px; color: #667eea; font-style: italic;');
    
    // -------------------------------------------------
    // FIN DEL PROYECTO 1
    // -------------------------------------------------
});