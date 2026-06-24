# Mentoria

## 📘 Descripción general
**Mentoria** es un aplicativo web de tutorías académicas que utiliza un asistente basado en Inteligencia Artificial para apoyar a estudiantes y docentes en distintos momentos de la vida académica.

Mentoria cubre un frente:

1. **Tutorías académicas**
   - Estudio de cualquier tema de Matematicas o Programación.
   - El estudiante selecciona asignatura y tematicas.
   - El estudiante formula preguntas y recibe respuestas contextualizadas por el asistente de IA.

---

## 🎯 Objetivo del proyecto

Proveer una plataforma de apoyo académico donde los usuarios puedan interactuar con un asistente basado en IA que responda preguntas y guíe el aprendizaje de acuerdo con:
- Asignatura
- Tema específico y/o subtemas

---

## 👥 Usuarios del sistema

### Estudiantes
- Acceden a tutorías.
- Realizan preguntas académicas según su contexto educativo.

### Docentes
- Acceden a la plataforma como apoyo académico.
- Pueden utilizar el sistema como herramienta complementaria para tutorías.

### Acceso general
- Cualquier persona con acceso habilitado a un correo electronico.

---

## 🖥️ Tecnologías del Frontend

El frontend del proyecto está desarrollado con las siguientes tecnologías:

- **Framework:** React 19
- **Bundler:** Vite
- **Lenguajes:**
  - JavaScript
  - HTML
  - CSS puro

### 📦 Dependencias principales
- axios – consumo de API
- react-router / react-router-dom – manejo de rutas
- react-hook-form – manejo de formularios
- react-markdown – renderizado de contenido Markdown
- remark-gfm / remark-math – soporte Markdown extendido y matemático
- rehype-katex / rehype-highlight – renderizado de fórmulas y código
- katex – fórmulas matemáticas
- react-select – selectores avanzados
- react-icons – iconografía
- hamburger-react – menú responsive
- js-cookie – manejo de cookies

### 🛠️ Dependencias de desarrollo
- Vite
- ESLint
- @vitejs/plugin-react
- Tipos para React y React DOM

---

## 📁 Estructura del proyecto

La aplicación frontend está organizada siguiendo una separación clara entre lógica de acceso a datos, componentes visuales y manejo de estado global.

```
/src
|   App.css
|   App.jsx
|   index.css
|   main.jsx
|   sabito.gif
|   
+---api
|       auth.api.js
|       axios.js
|       catalogo.api.js
|       chat.api.js
|       
+---assets
+---components
|   +---forms
|   +---pures
|   |   +---aside
|   |   |       Aside.jsx
|   |   |       AsideHeader.jsx
|   |   |       ConversationItem.jsx
|   |   |       ConversationList.jsx
|   |   |       EmptyState.jsx
|   |   |       NewChatButton.jsx
|   |   |       
|   |   +---conversacion
|   |   |       ConversacionEnVivo.jsx
|   |   |       MensajeAsistente.jsx
|   |   |       
|   |   \---newchat
|   |           NewChatForm.jsx
|   |           
|   \---ui
+---context
|       AuthContext.jsx
|       ChatContext.jsx
|       
+---hooks
|       useAuth.js
|       useChat.js
|       
+---pages
|       Chat.jsx
|       clic.mp3
|       Dashboard.jsx
|       error.mp3
|       Login.jsx
|       Register.jsx
|       success.mp3
|       
+---routes
|       AppRouter.jsx
|       ProtectedRoute.jsx
|       
+---styles
|       aside.css
|       chat.css
|       chat1.css
|       chatlive.css
|       global.css
|       login.css
|       login.jpg
|       login1.css
|       mensajeAsistente.styles.css
|       newchat.css
|       register.css
|       register1.css
|       
\---utils
        formateaFecha.js
        generateChatPDF.js
```

---

## 🧭 Navegación principal

La aplicación cuenta con las siguientes pantallas principales:


- **Home / Login**
  - Pantalla inicial donde el usuario ingresa su correo y contraseña.
  - El acceso está condicionado a que el correo esté activo.

- ** /register
 - Pantalla de registro de usuarios nuevos en el aplicativo, se puede registrar cualquier persona con un correo electronico activo

- **Tutorías**
  - Espacio para realizar preguntas académicas sobre cualquier Matematicas y Programación.

---

## 🔐 Autenticación y acceso

El flujo de autenticación funciona de la siguiente manera:

1. El usuario ingresa su **correo** en el frontend.
2. El cliente envía la información al backend.
3. El backend realiza la validacion de existencia y habilitación del usuario.
4. Si el usuario existe y está habilitado, retorna la información del usuario.
5. El frontend almacena los datos del usuario en **localStorage** para mantener la sesión.

Este mecanismo garantiza que solo usuarios autorizados dentro del entorno académico puedan acceder a la plataforma.

---

## 📡 Comunicación con el backend y flujo del asistente IA

- El frontend utiliza **fetch** para la comunicación con el backend.
- El backend actúa como intermediario entre:
  - AWS Bedrock (modelo LLM), DB (MySQL)

### Contexto enviado al asistente

Cada consulta enviada al asistente incluye:
- Asignatura
- Tema
- Subtema (Si hay)

Este contexto permite que las respuestas del asistente sean precisas y alineadas con el entorno académico del usuario.

---

## 🧠 Decisiones técnicas

### Uso de Context API
Se utiliza **Context API** para el manejo del estado global debido a:
- Alcance controlado del estado (conversaciones, mensajes y datos académicos).
- Menor complejidad frente a soluciones como Redux.
- Mejor legibilidad y mantenimiento del código para un equipo pequeño.

### Separación de componentes
La estructura `containers / forms / pure` permite:
- Separar lógica de negocio de presentación.
- Facilitar reutilización de componentes.
- Simplificar pruebas y mantenimiento.

### Uso de CSS puro
Se opta por **CSS puro** para:
- Mantener control total sobre los estilos.
- Evitar dependencias adicionales.
- Facilitar personalización visual según identidad institucional.

### fetch centralizado
El uso de Axios permite:
- Centralizar la comunicación con el backend.
- Manejar errores y respuestas de forma consistente.
- Facilitar el envío de headers y contexto académico.

---

## 🔄 Flujo del chat académico

1. El usuario inicia una conversación desde la interfaz.
2. Se crea una nueva conversación en el backend (`creaConversacion`).
3. El usuario envía un mensaje (`creaMensaje`).
4. El frontend envía el contexto académico:
   - Asignatura
   - Tema
   - Subtema
5. El backend procesa la solicitud y consulta el LLM en AWS Bedrock.
6. La respuesta generada es almacenada y retornada al frontend.
7. El frontend renderiza la respuesta en el chat.
8. El historial de la conversación se mantiene activo para el contexto.

---

## 🚀 Despliegue del frontend

### Requisitos
- Node.js 18 o superior
- Servidor web (Nginx, Apache, Vercel, Netlify, etc.)

### Construcción del proyecto

```bash
npm install
npm run build
```

El comando genera los archivos estáticos en la carpeta `dist/`.

### Despliegue

- Los archivos generados pueden ser servidos desde cualquier servidor web.
- El frontend depende de la disponibilidad del backend para autenticación y generación de respuestas.

---

## 🚦 Estado del proyecto

- ✅ **En producción**

---

## 🔐 Autenticación y acceso (pendiente de detallar)

- Autenticación mediante correo.

---

## 📌 Notas

Esta documentación corresponde al **frontend en React** del aplicativo Mentoria. La lógica del asistente de IA y el procesamiento de preguntas se gestiona desde servicios backend independientes.

