
// =================================
// MODEL GRAPHIC
// JAVASCRIPT PRINCIPAL
// =================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("MODEL GRAPHIC está funcionando correctamente.");

});


// CONSULTAR PRODUCTOS

function consultarProducto(nombre) {

    alert("Has seleccionado: " + nombre +
          "\nPronto podrás realizar tu compra en nuestra tienda.");

}


// =================================
// CONTROL DEL SLIDER
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const carrusel = document.querySelector("#carruselModel");

    if (carrusel) {

        bootstrap.Carousel.getOrCreateInstance(carrusel, {
            interval: 3500,
            ride: "carousel",
            pause: false,
            wrap: true
        });

    }

});


// =================================
// SISTEMA DE REGISTRO Y LOGIN
// MODEL GRAPHIC
// =================================

// OBTENER USUARIOS GUARDADOS

function obtenerUsuarios() {

    return JSON.parse(localStorage.getItem("usuariosMG")) || [];

}


// REGISTRAR USUARIO

const formularioRegistro = document.getElementById("formRegistro");

formularioRegistro.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("registroNombre").value.trim();
    const email = document.getElementById("registroEmail").value.trim().toLowerCase();
    const password = document.getElementById("registroPassword").value;

    const usuarios = obtenerUsuarios();

    const existe = usuarios.find(usuario => usuario.email === email);

    if (existe) {

        mostrarMensaje("Este correo ya está registrado.", "red");
        return;

    }

    const nuevoUsuario = {
        nombre: nombre,
        email: email,
        password: password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuariosMG", JSON.stringify(usuarios));

    mostrarMensaje("¡Registro exitoso! Ya puedes iniciar sesión.", "green");

    formularioRegistro.reset();

});


// INICIAR SESION

const formularioLogin = document.getElementById("formLogin");

formularioLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const usuarios = obtenerUsuarios();

    const usuario = usuarios.find(
        usuario => usuario.email === email && usuario.password === password
    );

    if (!usuario) {

        mostrarMensaje("Correo o contraseña incorrectos.", "red");
        return;

    }

    localStorage.setItem("sesionMG", JSON.stringify({
        nombre: usuario.nombre,
        email: usuario.email
    }));

    mostrarMensaje("¡Bienvenido a MODEL GRAPHIC!", "green");

    mostrarEstadoCuenta();

    formularioLogin.reset();

});


// MOSTRAR MENSAJES

function mostrarMensaje(mensaje, color) {

    const elemento = document.getElementById("mensajeCuenta");

    elemento.textContent = mensaje;
    elemento.style.color = color;

}


// MOSTRAR USUARIO ACTIVO

function mostrarEstadoCuenta() {

    const sesion = JSON.parse(localStorage.getItem("sesionMG"));

    const estado = document.getElementById("estadoCuenta");

    if (sesion) {

        estado.textContent = "Sesión iniciada: " + sesion.nombre;

        const boton = document.createElement("button");

        boton.textContent = "Cerrar sesión";
        boton.className = "btn btn-outline-danger mt-2";

        boton.onclick = cerrarSesion;

        estado.appendChild(boton);

    }

}


// CERRAR SESION

function cerrarSesion() {

    localStorage.removeItem("sesionMG");

    document.getElementById("estadoCuenta").textContent = "";

    mostrarMensaje("Has cerrado sesión correctamente.", "green");

}


// COMPROBAR SESION AL CARGAR

document.addEventListener("DOMContentLoaded", function() {

    mostrarEstadoCuenta();

});


// =================================
// CARRITO DE COMPRAS
// MODEL GRAPHIC
// =================================

// PRODUCTOS Y PRECIOS DE DEMOSTRACION

const productosMG = {
    agenda: {
        nombre: "Agenda personalizada",
        precio: 35000
    },
    juego: {
        nombre: "Juego FIGURA LOCA",
        precio: 45000
    },
    camiseta: {
        nombre: "Camiseta estampada",
        precio: 30000
    },
    pocillo: {
        nombre: "Pocillo personalizado",
        precio: 25000
    },
    baraja: {
        nombre: "Baraja de naipes",
        precio: 20000
    },
    accesorio: {
        nombre: "Accesorios",
        precio: 15000
    }
};

// RECUPERAR CARRITO

let carritoMG = JSON.parse(
    localStorage.getItem("carritoMG")
) || [];


// FORMATO DE DINERO

function formatoDinero(valor) {

    return valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });

}


// AGREGAR PRODUCTOS

function agregarAlCarrito(id) {

    const producto = productosMG[id];

    if (!producto) return;

    const existente = carritoMG.find(item => item.id === id);

    if (existente) {

        existente.cantidad++;

    } else {

        carritoMG.push({
            id: id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });

    }

    guardarCarrito();

    alert("Producto agregado al carrito.");

}


// GUARDAR CARRITO

function guardarCarrito() {

    localStorage.setItem(
        "carritoMG",
        JSON.stringify(carritoMG)
    );

    mostrarCarrito();

}


// MOSTRAR PRODUCTOS

function mostrarCarrito() {

    const lista = document.getElementById("listaCarrito");

    if (!lista) return;

    lista.innerHTML = "";

    if (carritoMG.length === 0) {

        lista.innerHTML =
            '<p class="carrito-vacio">Tu carrito está vacío.</p>';

    }

    carritoMG.forEach((producto, indice) => {

        const elemento = document.createElement("div");

        elemento.className = "producto-carrito";

        const informacion = document.createElement("div");

        const nombre = document.createElement("h5");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = formatoDinero(
            producto.precio * producto.cantidad
        );

        informacion.append(nombre, precio);

        const controles = document.createElement("div");
        controles.className = "controles-carrito";

        const menos = document.createElement("button");
        menos.textContent = "-";
        menos.addEventListener("click", () => cambiarCantidad(indice, -1));

        const cantidad = document.createElement("span");
        cantidad.textContent = producto.cantidad;

        const mas = document.createElement("button");
        mas.textContent = "+";
        mas.addEventListener("click", () => cambiarCantidad(indice, 1));

        const eliminar = document.createElement("button");
        eliminar.className = "btn-eliminar";
        eliminar.innerHTML = '<i class="bi bi-trash"></i>';
        eliminar.addEventListener("click", () => eliminarProducto(indice));

        controles.append(menos, cantidad, mas, eliminar);

        elemento.append(informacion, controles);

        lista.appendChild(elemento);

    });

    actualizarTotales();

}


// CAMBIAR CANTIDAD

function cambiarCantidad(indice, cambio) {

    carritoMG[indice].cantidad += cambio;

    if (carritoMG[indice].cantidad <= 0) {

        carritoMG.splice(indice, 1);

    }

    guardarCarrito();

}


// ELIMINAR PRODUCTO

function eliminarProducto(indice) {

    carritoMG.splice(indice, 1);

    guardarCarrito();

}


// ACTUALIZAR TOTALES

function actualizarTotales() {

    const subtotal = carritoMG.reduce(
        (suma, producto) =>
            suma + producto.precio * producto.cantidad, 0
    );

    document.getElementById("subtotal").textContent =
        formatoDinero(subtotal);

    document.getElementById("total").textContent =
        formatoDinero(subtotal);

    const cantidad = carritoMG.reduce(
        (suma, producto) => suma + producto.cantidad, 0
    );

    document.getElementById("contadorCarrito").textContent = cantidad;

}


// VACIAR CARRITO

function vaciarCarrito() {

    if (carritoMG.length === 0) return;

    if (confirm("¿Deseas vaciar el carrito?")) {

        carritoMG = [];

        guardarCarrito();

    }

}


// FINALIZAR COMPRA

function finalizarCompra() {

    if (carritoMG.length === 0) {

        alert("Agrega productos antes de finalizar tu compra.");

        return;

    }

    const sesion = JSON.parse(
        localStorage.getItem("sesionMG")
    );

    if (!sesion) {

        alert("Debes iniciar sesión antes de realizar una compra.");

        const modal = new bootstrap.Modal(
            document.getElementById("modalCuenta")
        );

        modal.show();

        return;

    }

    const subtotal = carritoMG.reduce(
        (suma, producto) =>
            suma + producto.precio * producto.cantidad, 0
    );

    const compra = {
        numero: "MG-" + Date.now(),
        cliente: sesion.nombre,
        correo: sesion.email,
        productos: [...carritoMG],
        total: subtotal,
        fecha: new Date().toLocaleString("es-CO")
    };

    const ventas = JSON.parse(
        localStorage.getItem("ventasMG")
    ) || [];

    ventas.push(compra);

    localStorage.setItem("ventasMG", JSON.stringify(ventas));

    alert(
        "¡Compra registrada correctamente!\n" +
        "Número de compra: " + compra.numero +
        "\nTotal: " + formatoDinero(subtotal)
    );

    carritoMG = [];

    guardarCarrito();

}


// CARGAR CARRITO AL ABRIR LA PAGINA

document.addEventListener("DOMContentLoaded", function() {

    mostrarCarrito();

});


// =================================
// MODULO DE VENTAS Y FACTURACION
// MODEL GRAPHIC
// =================================

// CONSULTAR VENTAS REGISTRADAS

function obtenerVentas() {

    return JSON.parse(localStorage.getItem("ventasMG")) || [];

}


// MOSTRAR HISTORIAL DE VENTAS

function mostrarVentas() {

    const tabla = document.getElementById("tablaVentas");

    if (!tabla) return;

    const ventas = obtenerVentas();

    tabla.replaceChildren();

    if (ventas.length === 0) {

        const fila = document.createElement("tr");
        const celda = document.createElement("td");

        celda.colSpan = 5;
        celda.className = "text-center";
        celda.textContent = "No hay ventas registradas.";

        fila.appendChild(celda);
        tabla.appendChild(fila);

        return;

    }

    ventas.forEach((venta, indice) => {

        const fila = document.createElement("tr");

        const datos = [
            venta.numero,
            venta.cliente,
            venta.fecha,
            formatoDinero(venta.total)
        ];

        datos.forEach(texto => {

            const celda = document.createElement("td");
            celda.textContent = texto;
            fila.appendChild(celda);

        });

        const accion = document.createElement("td");
        const boton = document.createElement("button");

        boton.className = "btn btn-sm btn-model";
        boton.textContent = "Ver comprobante";

        boton.addEventListener("click", function() {
            generarComprobante(indice);
        });

        accion.appendChild(boton);
        fila.appendChild(accion);

        tabla.appendChild(fila);

    });

}


// GENERAR COMPROBANTE

function generarComprobante(indice) {

    const ventas = obtenerVentas();
    const venta = ventas[indice];

    if (!venta) return;

    const datos = document.getElementById("datosComprobante");

    datos.replaceChildren();

    const informacion = [
        "Número de compra: " + venta.numero,
        "Cliente: " + venta.cliente,
        "Correo: " + venta.correo,
        "Fecha: " + venta.fecha
    ];

    informacion.forEach(texto => {

        const parrafo = document.createElement("p");
        parrafo.textContent = texto;
        datos.appendChild(parrafo);

    });

    const detalle = document.getElementById("detalleComprobante");

    detalle.replaceChildren();

    venta.productos.forEach(producto => {

        const fila = document.createElement("tr");

        const valores = [
            producto.nombre,
            producto.cantidad,
            formatoDinero(producto.precio),
            formatoDinero(producto.precio * producto.cantidad)
        ];

        valores.forEach(valor => {

            const celda = document.createElement("td");
            celda.textContent = valor;
            fila.appendChild(celda);

        });

        detalle.appendChild(fila);

    });

    document.getElementById("totalComprobante").textContent =
        formatoDinero(venta.total);

    document.getElementById("comprobante").style.display = "block";

    document.getElementById("comprobante").scrollIntoView({
        behavior: "smooth"
    });

}


// CARGAR VENTAS AL ABRIR LA PAGINA

document.addEventListener("DOMContentLoaded", function() {

    mostrarVentas();

});
