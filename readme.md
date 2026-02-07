# 📌 Sesiones de Usuarios con LocalStorage y SessionStorage

Proyecto desarrollado para el **Módulo 4**, cuyo objetivo es implementar la lógica necesaria para distinguir sesiones de usuarios, utilizando arreglos y herramientas de JavaScript para manejar información persistente mediante **LocalStorage** y **SessionStorage**.

---

## 🧠 Descripción del Proyecto

Esta aplicación web permite simular un sistema de sesiones de usuarios donde cada usuario cuenta con:

- Un **ID de sesión único**
- Información de la sesión actual (IP simulada, fecha de inicio)
- Un historial de **búsquedas de ciudades**
- Persistencia de datos según el tipo de almacenamiento seleccionado

El historial de búsquedas se guarda por usuario y se limita a las **últimas 10 consultas**, cumpliendo con los requisitos del ejercicio.

---

## 🚀 Funcionalidades Principales

- ✅ Generación automática de ID de sesión
- ✅ Distinción de usuarios por sesión
- ✅ Uso de **LocalStorage** (persistente)
- ✅ Uso de **SessionStorage** (temporal)
- ✅ Registro de historial de ciudades consultadas
- ✅ Límite de 10 búsquedas por usuario
- ✅ Limpieza de historial con confirmación visual
- ✅ Notificaciones tipo **toast**
- ✅ Confirmaciones elegantes con **SweetAlert2**
- ✅ Interfaz responsive y amigable

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **LocalStorage / SessionStorage**
- **SweetAlert2 (CDN)**

---

## 📂 Estructura del Proyecto

````text
📁 proyecto-sesiones
│
├── index.html
├── README.md
│
├── 📁 css
│ └── styles.css
│
└── 📁 js
└── app.js
````

---

## 👤 Gestión de Sesiones

- Al cargar la página se verifica si existe un `userId` almacenado.
- Si no existe, se genera uno nuevo utilizando la fecha actual y un valor aleatorio.
- El ID se almacena según el tipo de storage seleccionado.
- Cada usuario mantiene su propio historial de búsquedas.

---

## 🌎 Historial de Búsquedas

- Cada búsqueda registra:
  - Nombre de la ciudad
  - Coordenadas simuladas
  - Fecha y hora
- El historial:
  - Se guarda como un arreglo
  - Se limita a 10 registros
  - Se asocia al ID del usuario
- Se puede eliminar completamente con confirmación.

---

## 🔔 Notificaciones y Alertas

- Se utilizan **toasts personalizados** para:
  - Confirmar acciones exitosas
  - Mostrar errores
  - Informar cambios de almacenamiento
- Para acciones críticas (eliminar historial), se utiliza **SweetAlert2** para mejorar la experiencia del usuario.

---

## 🎨 Interfaz de Usuario

- Diseño moderno con gradientes
- Animaciones suaves
- Totalmente responsive
- Uso de iconos para mejorar la comprensión visual

---

## 📌 Cómo Ejecutar el Proyecto

1. Clonar o descargar el repositorio
2. Abrir el archivo `index.html` en el navegador
3. Interactuar con la aplicación directamente (no requiere servidor)

---

## ✨ Conclusión

Este proyecto demuestra el uso práctico de arreglos, manejo del DOM y almacenamiento web, aplicando buenas prácticas de experiencia de usuario y organización del código, cumpliendo con los objetivos planteados para el módulo.

---

💜 *Proyecto desarrollado con fines educativos.*
