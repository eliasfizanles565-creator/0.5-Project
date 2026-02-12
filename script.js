/* ============================================ */
/* ============ PROYECTO 1 - JAVASCRIPT ====== */
/* ============ COMANDOS SECRETOS ============ */
/* ============ VERSIÓN CORREGIDA ============ */
/* ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ---------- VARIABLES ----------
    const botonModo = document.getElementById('btnModo');
    const body = document.body;
    const mochiImg = document.getElementById('mochiImg');
    const mochiTexto = document.getElementById('mochiTexto');
    const mochiContainer = document.querySelector('.mochi-container');
    const shibaImg = document.getElementById('shibaImg');
    const shibaTexto = document.getElementById('shibaTexto');
    
    // ---------- MODO OSCURO ----------
    if (botonModo && body) {
        botonModo.addEventListener('click', function() {
            body.classList.toggle('modo-oscuro');
            botonModo.textContent = body.classList.contains('modo-oscuro') 
                ? '☀️ MODO CLARO' 
                : '🌙 MODO ÉPICO';
        });
    }
    
    // ---------- MOCHI-CHAN - MENSAJES AUTOMÁTICOS (CORREGIDO) ----------
    if (mochiImg && mochiTexto) {
        
        // 10 MENSAJES ÉPICOS
        const frasesMochi = [
            '✨ ¡Hola, maestro! ✨',
            '💜 ¿Me extrañaste? 💜',
            '🌸 Eres mi creador favorito 🌸',
            '🌟 ¡Juntos construiremos un imperio! 🌟',
            '👧 Mochi-chan te ama 💕',
            '🌙 Incluso en modo oscuro, te miro',
            '⚡ 5 clicks = COMANDO SECRETO ⚡',
            '🐶 Shiba dice hola',
            '💜 Escribe MOCHI, SHIBA o IMPERIO',
            '👑 ¿Cuál es tu comando favorito? 👑'
        ];
        
        let indiceMouse = 0;
        let intervaloMochi = null;
        
        // ---------- 🟢 MOUSEENTER: INICIAR CICLO AUTOMÁTICO (CORREGIDO) ----------
        mochiImg.addEventListener('mouseenter', function() {
            // Efecto de crecer
            mochiImg.style.transform = 'scale(1.2)';
            
            // Limpiar intervalo anterior (por si acaso)
            if (intervaloMochi) clearInterval(intervaloMochi);
            
            // INICIAR NUEVO CICLO: cambia mensaje CADA 1.2 SEGUNDOS
            // AHORA SÍ FUNCIONA SIN HACER CLICK
            intervaloMochi = setInterval(function() {
                indiceMouse = (indiceMouse + 1) % frasesMochi.length;
                mochiTexto.innerHTML = frasesMochi[indiceMouse];
            }, 1200);
        });
        
        // ---------- MOUSELEAVE: DETENER CICLO ----------
        mochiImg.addEventListener('mouseleave', function() {
            mochiImg.style.transform = 'scale(1)';
            
            if (intervaloMochi) {
                clearInterval(intervaloMochi);
                intervaloMochi = null;
            }
            
            // Volver a la frase inicial
            mochiTexto.innerHTML = frasesMochi[0];
            indiceMouse = 0;
        });
        
        // ---------- CLICK: SOLO BRINCO Y COMANDOS ----------
        mochiImg.addEventListener('click', function() {
            // Efecto de brinco (sin cambiar texto)
            mochiImg.style.transform = 'scale(1.3)';
            setTimeout(function() {
                mochiImg.style.transform = 'scale(1)';
            }, 200);
            
            // EL TEXTO NO CAMBIA AQUÍ, SOLO CON MOUSEENTER
        });
        
        // ---------- COMANDOS SECRETOS ----------
        let contadorClicks = 0;
        let comandoActivo = false;
        let modoDiosActivo = false;
        let modoImperioActivo = false;
        let modoShibaActivo = false;
        
        // Crear input secreto
        const inputSecreto = document.createElement('input');
        inputSecreto.type = 'text';
        inputSecreto.placeholder = '✨ INGRESA EL COMANDO ✨';
        inputSecreto.className = 'input-secreto';
        inputSecreto.style.display = 'none';
        
        // Crear mensaje secreto
        const mensajeSecreto = document.createElement('div');
        mensajeSecreto.className = 'mensaje-secreto';
        mensajeSecreto.style.display = 'none';
        
        if (mochiContainer) {
            mochiContainer.appendChild(inputSecreto);
            mochiContainer.appendChild(mensajeSecreto);
        }
        
        // CONTADOR DE 5 CLICKS
        mochiImg.addEventListener('click', function() {
            
            // Efecto de brinco (ya está arriba, pero lo dejamos aquí también)
            mochiImg.style.transform = 'scale(1.3)';
            setTimeout(function() {
                mochiImg.style.transform = 'scale(1)';
            }, 200);
            
            contadorClicks++;
            
            if (contadorClicks === 5) {
                
                if (modoDiosActivo || modoImperioActivo || modoShibaActivo) {
                    inputSecreto.placeholder = '❌ ESCRIBE "SALIR" PARA DESACTIVAR ❌';
                } else {
                    inputSecreto.placeholder = '✨ INGRESA EL COMANDO ✨';
                }
                
                inputSecreto.style.display = 'block';
                inputSecreto.focus();
                mochiTexto.innerHTML = '🔐 ¿CUÁL ES EL COMANDO? 🔐';
                
                contadorClicks = 0;
                comandoActivo = true;
                
                setTimeout(function() {
                    if (comandoActivo) {
                        inputSecreto.style.display = 'none';
                        mensajeSecreto.style.display = 'none';
                        mochiTexto.innerHTML = frasesMochi[0];
                        comandoActivo = false;
                    }
                }, 15000);
            }
        });
        
        // PROCESAR COMANDOS
        inputSecreto.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const comando = inputSecreto.value.toUpperCase().trim();
                
                // ---------- COMANDO: SALIR ----------
                if (comando === 'SALIR') {
                    mochiImg.classList.remove('mochi-dios');
                    modoDiosActivo = false;
                    
                    if (shibaImg) {
                        shibaImg.classList.remove('shiba-dios');
                        shibaImg.style.transform = 'scale(1)';
                    }
                    modoShibaActivo = false;
                    
                    body.classList.remove('modo-imperio');
                    modoImperioActivo = false;
                    
                    mensajeSecreto.style.display = 'block';
                    mensajeSecreto.innerHTML = '✅ MODOS DESACTIVADOS ✅<br>✨ Vuelve cuando quieras ✨';
                    mensajeSecreto.style.background = 'linear-gradient(135deg, #8b5cf6, #6d28d9)';
                    
                    inputSecreto.style.display = 'none';
                    inputSecreto.value = '';
                    comandoActivo = false;
                    
                    setTimeout(function() {
                        mensajeSecreto.style.display = 'none';
                    }, 3000);
                    
                    mochiTexto.innerHTML = frasesMochi[0];
                }
                
                // ---------- COMANDO: MOCHI ----------
                else if (comando === 'MOCHI') {
                    mochiImg.classList.add('mochi-dios');
                    modoDiosActivo = true;
                    
                    if (shibaImg) {
                        shibaImg.classList.remove('shiba-dios');
                        shibaImg.style.transform = 'scale(1)';
                    }
                    modoShibaActivo = false;
                    body.classList.remove('modo-imperio');
                    modoImperioActivo = false;
                    
                    mensajeSecreto.style.display = 'block';
                    mensajeSecreto.innerHTML = '🌸🌸🌸 MODO DIOS ACTIVADO 🌸🌸🌸<br>✨ Mochi-chan te ama infinitamente ✨';
                    mensajeSecreto.style.background = 'linear-gradient(135deg, #ff69b4, #ff1493)';
                    mochiTexto.innerHTML = '👑 MOCHI DIOS 👑';
                    
                    inputSecreto.style.display = 'none';
                    inputSecreto.value = '';
                    comandoActivo = false;
                    
                    setTimeout(function() {
                        mensajeSecreto.style.display = 'none';
                    }, 4000);
                }
                
                // ---------- COMANDO: SHIBA ----------
                else if (comando === 'SHIBA') {
                    if (shibaImg) {
                        shibaImg.classList.add('shiba-dios');
                        shibaImg.style.transform = 'scale(1.3)';
                        modoShibaActivo = true;
                        
                        mochiImg.classList.remove('mochi-dios');
                        modoDiosActivo = false;
                        body.classList.remove('modo-imperio');
                        modoImperioActivo = false;
                        
                        mensajeSecreto.style.display = 'block';
                        mensajeSecreto.innerHTML = '🐾🐾🐾 MODO SHIBA SUPREMO 🐾🐾🐾<br>✨ Shiba bebé te elige como su maestro ✨';
                        mensajeSecreto.style.background = 'linear-gradient(135deg, #ffd700, #ffa500)';
                        mochiTexto.innerHTML = '🐶 SHIBA DIOS ACTIVADO 🐶';
                        
                        inputSecreto.style.display = 'none';
                        inputSecreto.value = '';
                        comandoActivo = false;
                        
                        setTimeout(function() {
                            mensajeSecreto.style.display = 'none';
                        }, 4000);
                    }
                }
                
                // ---------- COMANDO: IMPERIO (CORREGIDO) ----------
                else if (comando === 'IMPERIO') {
                    // ACTIVAR MODO IMPERIO
                    body.classList.add('modo-imperio');
                    modoImperioActivo = true;
                    
                    // ACTIVAR MOCHI DIOS AUTOMÁTICAMENTE
                    mochiImg.classList.add('mochi-dios');
                    modoDiosActivo = true;
                    
                    // ACTIVAR SHIBA DIOS AUTOMÁTICAMENTE
                    if (shibaImg) {
                        shibaImg.classList.add('shiba-dios');
                        shibaImg.style.transform = 'scale(1.3)';
                        modoShibaActivo = true;
                    }
                    
                    mensajeSecreto.style.display = 'block';
                    mensajeSecreto.innerHTML = '👑👑👑 MODO EMPERADOR 👑👑👑<br>✨ TODO EL IMPERIO TE OBEDECE ✨';
                    mensajeSecreto.style.background = 'linear-gradient(135deg, #ffd700, #b8860b)';
                    mochiTexto.innerHTML = '🏰 EMPERADOR DEL CÓDIGO 🏰';
                    
                    inputSecreto.style.display = 'none';
                    inputSecreto.value = '';
                    comandoActivo = false;
                    
                    setTimeout(function() {
                        mensajeSecreto.style.display = 'none';
                    }, 4000);
                }
                
                // ---------- COMANDO INCORRECTO ----------
                else {
                    mensajeSecreto.style.display = 'block';
                    mensajeSecreto.innerHTML = '❌ COMANDO INCORRECTO ❌<br>Intenta: MOCHI, SHIBA, IMPERIO o SALIR';
                    mensajeSecreto.style.background = 'linear-gradient(135deg, #ef4444, #b91c1c)';
                    
                    setTimeout(function() {
                        mensajeSecreto.style.display = 'none';
                    }, 2000);
                    
                    inputSecreto.value = '';
                }
            }
        });
    }
    
    // ---------- SHIBA BEBÉ - MENSAJES AUTOMÁTICOS (CORREGIDO) ----------
    if (shibaImg && shibaTexto) {
        
        const frasesShiba = [
            '🐾 ¡Guau guau! 🐾',
            '🐶 ¿Jugamos? 🐶',
            '🌟 Eres mi mejor amigo 🌟',
            '🥺 Más caricias por favor 🥺',
            '💛 Shiba te ama 💛',
            '🐕 El perro más feliz del mundo',
            '✨ 5 clicks en Mochi = comando secreto ✨'
        ];
        
        let indiceShiba = 0;
        let intervaloShiba = null;
        
        // 🟢 MOUSEENTER: CAMBIA MENSAJES AUTOMÁTICAMENTE (SIN CLICK)
        shibaImg.addEventListener('mouseenter', function() {
            shibaImg.style.transform = 'scale(1.2) rotate(5deg)';
            
            if (intervaloShiba) clearInterval(intervaloShiba);
            
            intervaloShiba = setInterval(function() {
                indiceShiba = (indiceShiba + 1) % frasesShiba.length;
                shibaTexto.innerHTML = frasesShiba[indiceShiba];
            }, 1500);
        });
        
        shibaImg.addEventListener('mouseleave', function() {
            shibaImg.style.transform = 'scale(1) rotate(0deg)';
            
            if (intervaloShiba) {
                clearInterval(intervaloShiba);
                intervaloShiba = null;
            }
            
            shibaTexto.innerHTML = '🐾 ¡Yo también quiero caricias! 🐾';
            indiceShiba = 0;
        });
        
        // CLICK: MENSAJE ESPECIAL TEMPORAL
        shibaImg.addEventListener('click', function() {
            shibaTexto.innerHTML = '🥺 ¡Te amo, maestro! 🥺🐶';
            setTimeout(function() {
                shibaTexto.innerHTML = '🐾 ¡Yo también quiero caricias! 🐾';
            }, 2000);
        });
    }
    
    // ---------- MENSAJE DE CONFIRMACIÓN ----------
    console.log('%c🌸 MODO IMPERIO CORREGIDO - TODO DORADO', 'font-size: 16px; color: gold; font-weight: bold;');
    console.log('%c🎮 MOCHI Y SHIBA YA CAMBIAN MENSAJES SIN CLICK', 'font-size: 14px; color: #8b5cf6;');
    console.log('%c📌 COMANDOS: MOCHI, SHIBA, IMPERIO, SALIR', 'font-size: 14px; color: #fbbf24;');
    
});