📘 Frontend – Posts & Comments Manager (Angular 21 + PrimeNG)

Aplicación cliente para gestionar posts y comentarios, desarrollada con Angular 21, PrimeNG, Bootstrap 5, PrimeIcons y RxJS. Consume la API REST del backend NestJS.

============================================================================================================================================

🚀 Tecnologías principales

Angular 21 (standalone components, signals, SSR)
PrimeNG 21 
Bootstrap 5 (estilos base y grid)
PrimeIcons (iconografía)
RxJS (manejo reactivo)

============================================================================================================================================

TypeScript

📦 Instalación y ejecución
1. Clonar el repositorio (frontend)
bash
git clone <url-del-frontend>
cd posts-comments-frontend
2. Instalar dependencias
bash
npm install
3. Configurar variables de entorno (opcional)
Por defecto, el frontend apunta a http://localhost:3000. Si tu backend corre en otro puerto o dominio, edita el archivo src/app/features/posts/services/posts.service.ts y cambia la variable apiUrl:

ts
private apiUrl = 'http://localhost:3000';
4. Ejecutar en modo desarrollo
bash
npm run start
La aplicación estará disponible en http://localhost:4200

5. Build para producción
bash
npm run build

============================================================================================================================================

🧩 Características implementadas

✅ Módulo de Posts
Listado de posts (título, autor, fecha, contenido truncado)
Búsqueda en tiempo real (usando signal search y computed)
Paginación, ordenamiento y redimensionamiento de columnas (PrimeNG table)
Botones de acción: Ver, Editar, Eliminar
Formulario reactivo con validaciones:
title: requerido, mínimo 3 caracteres
body: requerido, mínimo 10 caracteres
author: requerido
Carga masiva de posts (endpoint /posts/bulk) – se puede probar con el archivo JSON de ejemplo (entregable)

============================================================================================================================================

✅ Módulo de Comentarios
Visualización de comentarios en la página de detalle del post

Creación de comentario con formulario reactivo (nombre, email, contenido)

Eliminación de comentario

Actualización instantánea después de crear o eliminar

============================================================================================================================================

✅ Manejo de errores global
Interceptor HTTP que captura errores de la API y los normaliza

Servicio ErrorService que convierte errores técnicos en mensajes amigables para el usuario

Mensajes de error mostrados mediante Toast de PrimeNG

============================================================================================================================================

✅ Signals obligatorios
ts
posts = signal<Post[]>([]);
search = signal<string>('');
filteredPosts = computed(() => 
  posts().filter(p => p.title.toLowerCase().includes(search().toLowerCase()))
);

============================================================================================================================================

✅ Uso de RxJS
Se utilizan operadores como tap, catchError, delay, retry dentro del interceptor y servicios.

============================================================================================================================================

✅ UI y UX
Diseño con Bootstrap 5 y PrimeNG

Botones personalizados (rojo para acciones principales)

Tarjetas con hover y sombras

Spinners de carga (p-progressSpinner) en todas las operaciones asíncronas (listado, creación, edición, eliminación)

Tooltips en botones de acción

ConfirmDialog antes de eliminar

Toast para notificaciones de éxito/error

Estado vacío cuando no hay posts

============================================================================================================================================

✅ Estructura modular
text
src/app/
├── core/
│   ├── interceptors/   (error.interceptor)
│   ├── services/       (error.service)
│   └── utils/          (date.utils – utilidad de ejemplo)
├── shared/
│   ├── components/     (loading, alert – aunque no son obligatorios)
│   ├── pipes/          (truncate.pipe – ejemplo)
│   └── directives/     (highlight.directive – ejemplo)
├── features/
│   └── posts/
│       ├── pages/      (post-list, post-detail)
│       ├── components/ (post-form)
│       └── services/   (posts.service)
└── app.routes.ts
🧪 Pruebas con Postman / Thunder Client
Se incluye en el repositorio del backend una colección de pruebas (posts-comments-api-collection.json) que puedes importar para verificar todos los endpoints.

Además, se provee un archivo bulk-posts-example.json con datos de ejemplo para probar la carga masiva (POST /posts/bulk).

============================================================================================================================================

📜 Entregables incluidos
✅ Código fuente del frontend (Angular)

✅ README con instrucciones claras (este archivo)
✅ La colección de Postman y el JSON de carga masiva están en el repositorio del backend

🔗 Backend requerido
El frontend necesita que el backend NestJS esté corriendo en http://localhost:3000 (o la URL que definas en posts.service.ts). Asegúrate de seguir las instrucciones del README del backend para levantarlo.

📄 Licencia
Proyecto de prueba técnica