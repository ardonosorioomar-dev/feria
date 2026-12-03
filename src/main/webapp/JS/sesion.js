// Muestra quién tiene la sesión abierta y permite cerrarla (se usa en todas las páginas).
document.addEventListener('DOMContentLoaded', async () => {
    const boton = document.querySelector('a.btn-book');
    if (!boton) return;
    try {
        const resp = await fetch('api/auth/sesion');
        if (!resp.ok) return;
        const datos = await resp.json();
        if (!datos.autenticado) {
            boton.setAttribute('href', 'Login.html');
            return;
        }
        boton.textContent = 'SALIR · ' + String(datos.nombre).toUpperCase();
        boton.title = 'Cerrar sesión';
        boton.setAttribute('href', '#');
        boton.addEventListener('click', async (ev) => {
            ev.preventDefault();
            try { await fetch('api/auth/logout', { method: 'POST' }); } catch (e) { /* sin conexión */ }
            location.href = 'index.html';
        });
    } catch (e) {
        /* sin servidor (archivo abierto en local): se deja el botón como está */
    }
});
