// src/js/main.js

const informacionDeElite = {
  amalfi: { titulo: "Costa Amalfitana Curated Experience", precio: "$2,450 USD", resumen: "Alojamiento exclusivo en suites boutique suspendidas, traslados marítimos privados y atención personalizada." },
  kioto: { titulo: "Kioto Sagrado e Inmersión Cultural", precio: "$3,100 USD", resumen: "Estadía en Ryokan de alta gama con baños termales tradicionales y accesos preferenciales sin esperas a templos protegidos." },
  santorini: { titulo: "Santorini Oia Horizon", precio: "$1,980 USD", resumen: "Villas de arquitectura minimalista blanca, piscina infinita climatizada privada y catas VIP frente al atardecer de la caldera." }
};

let repositorioReservas = [];

// Elementos del Formulario Dinámico
const tabIdaVuelta = document.getElementById('tab-idavuelta');
const tabSoloIda = document.getElementById('tab-soloida');
const wrapperVuelta = document.getElementById('wrapper-vuelta');
const inputFechaVuelta = document.getElementById('fecha-vuelta');
const inputDestino = document.getElementById('destino');
const formReserva = document.getElementById('form-reserva');
const badgeReservas = document.getElementById('badge-reservas');
const contenedorInputsGrid = document.getElementById('contenedor-inputs-grid');

// Elementos de Modales
const modalDetalle = document.getElementById('modal-detalle');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescripcion = document.getElementById('modal-descripcion');
const modalPrecio = document.getElementById('modal-precio');

const modalReservas = document.getElementById('modal-reservas');
const btnMisReservas = document.getElementById('btn-mis-reservas');
const btnCerrarReservas = document.getElementById('btn-cerrar-reservas');
const listaReservasRender = document.getElementById('lista-reservas-render');

// NUEVOS ELEMENTOS CAPTURADOS: SISTEMA DE ACCESO COHERENTE
const modalAuth = document.getElementById('modal-auth');
const btnLoginModal = document.getElementById('btn-login-modal');
const btnCerrarAuth = document.getElementById('btn-cerrar-auth');
const formLoginManual = document.getElementById('form-login-manual');

// --- MANEJO DEL MODAL DE ACCESO (LOGIN) ---
btnLoginModal.addEventListener('click', () => {
  modalAuth.style.display = 'flex';
});

btnCerrarAuth.addEventListener('click', () => {
  modalAuth.style.display = 'none';
});

formLoginManual.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('auth-email').value;
  alert(`Acceso concedido a la cuenta premium: ${email}`);
  modalAuth.style.display = 'none';
  formLoginManual.reset();
});

function loginSocial(redSocial) {
  alert(`Estableciendo vinculación segura con los credenciales de ${redSocial}. Acceso Concedido.`);
  modalAuth.style.display = 'none';
}

// --- CAMBIO DE REJILLA DINÁMICA ---
tabSoloIda.addEventListener('click', () => {
  tabSoloIda.className = 'text-xs font-bold tracking-widest uppercase pb-2 border-b-2 border-mv-dark cursor-pointer transition-all';
  tabIdaVuelta.className = 'text-xs font-bold tracking-widest uppercase pb-2 border-b-2 border-transparent text-mv-dark/40 hover:text-mv-dark cursor-pointer transition-all';
  
  wrapperVuelta.classList.add('hidden');
  inputFechaVuelta.removeAttribute('required');
  inputFechaVuelta.value = "";

  contenedorInputsGrid.classList.remove('lg:grid-cols-5');
  contenedorInputsGrid.classList.add('lg:grid-cols-4');
});

tabIdaVuelta.addEventListener('click', () => {
  tabIdaVuelta.className = 'text-xs font-bold tracking-widest uppercase pb-2 border-b-2 border-mv-dark cursor-pointer transition-all';
  tabSoloIda.className = 'text-xs font-bold tracking-widest uppercase pb-2 border-b-2 border-transparent text-mv-dark/40 hover:text-mv-dark cursor-pointer transition-all';
  
  wrapperVuelta.classList.remove('hidden');
  inputFechaVuelta.setAttribute('required', '');

  contenedorInputsGrid.classList.remove('lg:grid-cols-4');
  contenedorInputsGrid.classList.add('lg:grid-cols-5');
});

// --- DIRECCIONAMIENTO AUTOCOMPLETADO ---
function reservarDestinoDirecto(nombreDestino) {
  inputDestino.value = nombreDestino;
  document.getElementById('buscador-itinerario').scrollIntoView({ behavior: 'smooth' });
}

// --- GUARDAR RESERVACIONES ---
formReserva.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigoLocalizador = "MV-" + Math.floor(100000 + Math.random() * 900000);

  const elementoReserva = {
    id: Date.now(),
    localizador: codigoLocalizador,
    origen: document.getElementById('origen').value,
    destino: inputDestino.value,
    fechaIda: document.getElementById('fecha-ida').value,
    fechaVuelta: inputFechaVuelta.value || 'Vuelo Directo / Solo Ida',
    viajeros: document.getElementById('viajeros').value
  };

  repositorioReservas.push(elementoReserva);
  badgeReservas.textContent = repositorioReservas.length;
  formReserva.reset();
  alert(`Itinerario procesado con éxito. Código de confirmación: ${codigoLocalizador}`);
});

// --- RENDERING VIAJES (ESTILO BOLETO VIP) ---
btnMisReservas.addEventListener('click', () => {
  listaReservasRender.innerHTML = '';
  if (repositorioReservas.length === 0) {
    listaReservasRender.innerHTML = '<p class="text-center py-8 text-sm text-mv-dark/40 font-light">No se registran pases de abordaje emitidos.</p>';
  } else {
    repositorioReservas.forEach((res) => {
      const ticket = document.createElement('div');
      ticket.className = 'border border-mv-champagne bg-[#FAFAFA] rounded-2xl overflow-hidden shadow-xs';
      ticket.innerHTML = `
        <div class="bg-mv-dark text-white px-5 py-3.5 flex justify-between items-center">
          <span class="text-[10px] font-bold tracking-widest uppercase">Pase de Itinerario Oficial</span>
          <span class="text-xs font-mono tracking-wider text-mv-gold">${res.localizador}</span>
        </div>
        <div class="p-6 space-y-4 text-sm">
          <div class="grid grid-cols-2 gap-4 border-b border-mv-champagne/40 pb-3">
            <div>
              <p class="text-[10px] uppercase font-bold text-mv-dark/40 tracking-wider">Punto de Partida</p>
              <p class="font-medium text-mv-dark">${res.origen}</p>
            </div>
            <div>
              <p class="text-[10px] uppercase font-bold text-mv-dark/40 tracking-wider">Destino Curado</p>
              <p class="font-medium text-mv-dark">${res.destino}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p class="text-[10px] uppercase font-bold text-mv-dark/40 tracking-wider">Salida Autorizada</p>
              <p class="text-mv-dark/80 font-medium">${res.fechaIda}</p>
            </div>
            <div>
              <p class="text-[10px] uppercase font-bold text-mv-dark/40 tracking-wider">Regreso Estimado</p>
              <p class="text-mv-dark/80 font-medium">${res.fechaVuelta}</p>
            </div>
          </div>
          <div class="pt-2 border-t border-dashed border-mv-champagne flex justify-between items-center text-xs">
            <span class="text-mv-dark/60">Acompañamiento: <strong>${res.viajeros}</strong></span>
            <span class="text-[10px] uppercase tracking-widest font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">Verificado</span>
          </div>
        </div>
      `;
      listaReservasRender.appendChild(ticket);
    });
  }
  modalReservas.style.display = 'flex';
});

btnCerrarReservas.addEventListener('click', () => { modalReservas.style.display = 'none'; });

// --- MODAL DETALLES ---
function verDetalleLugar(idLugar) {
  const data = informacionDeElite[idLugar];
  if (data) {
    modalTitulo.textContent = data.titulo;
    modalDescripcion.textContent = data.resumen;
    modalPrecio.textContent = data.precio;
    modalDetalle.style.display = 'flex';
  }
}
function cerrarModalDetalle() { modalDetalle.style.display = 'none'; }

// Cierre de modales haciendo clic en las capas traseras (overlay)
window.addEventListener('click', (e) => {
  if (e.target === modalDetalle) cerrarModalDetalle();
  if (e.target === modalReservas) modalReservas.style.display = 'none';
  if (e.target === modalAuth) modalAuth.style.display = 'none';
});