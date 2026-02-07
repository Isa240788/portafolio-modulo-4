'use strict';

// Declaración de variables
let historialLocalizaciones = [];
let usandoLocalStorage = true;

// arreglo con las ciudades de Chile
const ciudadesChile = ["Santiago", "Valparaiso", "Concepción", "La Serena","Antofagasta", "Temuco", "Puerto Montt", "Iquique", "Copiapó", "Rancagua", "Talca", "Chillán", "Osorno", "Punta Arenas"];

// Crear un ID de sesión
function generarIdSesion(){
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
}

// Inicializar el Storage y la sesión
function inicializarSesion() {
  let userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');

  if(!userId){
    userId = generarIdSesion();
    guardarUserId(userId);
  }

  // IP aleatoria simulada
  const ips = ['192.168.1.15', '10.0.0.88', '172.16.0.42', '200.1.2.3'];
  const userIP = ips[Math.floor(Math.random() * ips.length)];

  // Actualizar DOM
  document.getElementById('userId').textContent = userId.slice(0, 20) + '...';
  document.getElementById('userIP').textContent = userIP;
  document.getElementById('sessionTime').textContent = new Date().toLocaleString('es-CL'); 
  actualizarStorageUI();

  cargarHistorial(userId);
}

// Guardar ID de usuario en el storage activo
function guardarUserId(userId){
  if(usandoLocalStorage){
    localStorage.setItem('userId', userId);
  } else{
    sessionStorage.setItem('userId', userId);
  }
}

// Obtener el storage activo
function getStorage() {
  return usandoLocalStorage ? localStorage : sessionStorage;
}

// Guardar historial en el storage
function guardarHistorial(userId, historial) {
  getStorage().setItem(`historial_${userId}`, JSON.stringify(historial));
}

// Cargar historial desde el storage
function cargarHistorial(userId) {
  const historialGuardado = getStorage().getItem(`historial_${userId}`);
  if(historialGuardado){
    historialLocalizaciones = JSON.parse(historialGuardado);
    mostrarHistorial();
  }
}

// Buscar la localización (con confirm)
function buscarLocalizacion() {
  const ciudadSelect = document.getElementById('ciudadSelect');
  const ciudad = ciudadSelect.value;

  if(!ciudad) {
    mostrarNotificacion("❌ Por favor, selecciona una ciudad.", "error");
    return;
  }

  // Confirmación antes de agregar
  Swal.fire({
    title: `Agregar "${ciudad}" al historial?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí',
    cancelButtonText: 'No'
  }).then((result) => {
    if(result.isConfirmed){

      const coordenadas = {
        lat: (-39.8 + Math.random() * 4).toFixed(4),
        lng: (-76 + Math.random() * 10).toFixed(4)
      }

      const localizacion = {
        id: Date.now(),
        nombre: ciudad,
        coordenadas,
        timestamp: new Date().toLocaleString('es-CL'),
        userId: localStorage.getItem('userId') || sessionStorage.getItem('userId')
      }

      historialLocalizaciones.unshift(localizacion);

      if (historialLocalizaciones.length > 10) {
        historialLocalizaciones = historialLocalizaciones.slice(0, 10);
      }

      // Guardar en el storage
      guardarHistorial(localizacion.userId, historialLocalizaciones);

      // Limpiar select
      ciudadSelect.value = '';

      // Notificación de éxito
      mostrarNotificacion(`✅ "${ciudad}" agregada al historial`);

      mostrarHistorial();
    }
  });
}

// Mostrar historial en el DOM
function mostrarHistorial() {
  const contenedor = document.getElementById('historialList');
  document.getElementById('historialCount').textContent = historialLocalizaciones.length;

  if(!historialLocalizaciones.length) {
    contenedor.innerHTML = '<p style="text-align: center; color: #666">Sin consultas</p>';
    return;
  }

  contenedor.innerHTML = historialLocalizaciones.map(loc => `
    <div class="historial-item">
      <strong>${loc.nombre}</strong>
      <small>📍${loc.coordenadas.lat}°S, ${loc.coordenadas.lng}°W</small>
      <small>${loc.timestamp}</small>
    </div>  
  `).join('');
}

// Cambiar entre LocalStorage y SessionStorage
function cambiarAlmacenamiento() {
  usandoLocalStorage = !usandoLocalStorage;
  actualizarStorageUI();

  const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');
  cargarHistorial(userId);

  const tipo = usandoLocalStorage ? 'LocalStorage (Persiste)' : 'SessionStorage (Temporal)';
  mostrarNotificacion(`🔃 Cambiado a ${tipo}`, 'info');
}

// Actualizar la UI del storage
function actualizarStorageUI() {
  const tipo = usandoLocalStorage ? 'LocalStorage (Persiste)' : 'SessionStorage (Temporal)';
  document.getElementById('storageType').textContent = tipo;
  document.querySelector('.toogle-btn').textContent = usandoLocalStorage ? '🔃 SessionStorage' : '🔃 LocalStorage';
}

// Limpiar historial con confirm
function limpiarHistorial() {
  const userId = localStorage.getItem('userId') || sessionStorage.getItem('userId');

  Swal.fire({
    title: '¿Deseas eliminar tu historial?',
    text: 'Esta acción no se puede deshacer',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      historialLocalizaciones = [];
      getStorage().removeItem(`historial_${userId}`);
      mostrarHistorial();
      mostrarNotificacion('🗑️ Historial eliminado', 'success');
    }
  });
}

// Mostrar notificaciones tipo toast
function mostrarNotificacion(msg, tipo = 'success') {
  const colores = {
    success: '#28a745',
    error: '#dc3545',
    info: '#007bff'
  };

  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colores[tipo]};
    color: #fff;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,.2);
    z-index: 9999;
    font-size: 14px;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', inicializarSesion);
