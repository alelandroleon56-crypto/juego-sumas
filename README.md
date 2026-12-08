# ➕ SumaRápida - Juego de Sumas Escolar

Juego educativo de sumas para niños. Funciona en **móvil, tablet y ordenador**.  
Hecho con HTML, CSS y JavaScript puro (sin necesidad de instalar nada).

## 🎮 Características

- 3 niveles de dificultad (Fácil 1-10, Medio 1-50, Difícil 1-100)
- Temporizador de 60 segundos
- Sistema de puntuación + rachas
- Guardado del récord en el navegador
- Diseño colorido y responsive
- Funciona offline una vez cargado

## 📱 Cómo jugar

1. Elige la dificultad
2. Resuelve las sumas lo más rápido posible
3. Escribe la respuesta y pulsa ✓ o Enter
4. ¡Intenta conseguir la mayor puntuación!

---

## 🚀 Cómo subir el juego a GitHub (paso a paso)

### 1. Crea una cuenta en GitHub (si no tienes)
Ve a [https://github.com](https://github.com) y regístrate.

### 2. Crea un repositorio nuevo
1. En GitHub haz clic en el botón **+** (arriba a la derecha) → **New repository**
2. Nombre del repositorio: `juego-sumas` (o el que quieras)
3. Descripción (opcional): `Juego de sumas escolar`
4. Marca **Public**
5. **NO** marques "Add a README file" (ya tenemos uno)
6. Pulsa **Create repository**

### 3. Sube los archivos

**Opción A – Desde la web de GitHub (más fácil):**

1. En la página de tu repositorio nuevo, haz clic en **uploading an existing file**
2. Arrastra estos 4 archivos:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. Escribe un mensaje de commit (ej: `Primera versión del juego`)
4. Pulsa **Commit changes**

**Opción B – Con Git (si sabes usarlo):**

```bash
git clone https://github.com/TU-USUARIO/juego-sumas.git
cd juego-sumas
# Copia aquí los 4 archivos
git add .
git commit -m "Primera versión del juego de sumas"
git push origin main
```

### 4. Activa GitHub Pages (para que se abra en todos los dispositivos)

1. En tu repositorio ve a **Settings** (Configuración)
2. En el menú izquierdo entra en **Pages**
3. En **Source** elige **Deploy from a branch**
4. Branch: selecciona `main` (o `master`) y carpeta `/ (root)`
5. Pulsa **Save**

Espera 1-2 minutos. GitHub te dará una dirección como:

```
https://TU-USUARIO.github.io/juego-sumas/
```

¡Esa es la URL pública del juego! Se abre en cualquier móvil, tablet o PC.

---

## 📂 Estructura del proyecto

```
juego-sumas/
├── index.html      ← Página principal
├── style.css       ← Estilos y diseño
├── script.js       ← Lógica del juego
└── README.md       ← Este archivo
```

## 🛠️ Personalización rápida

- **Cambiar tiempo de partida**: en `script.js` busca `duration: 60`
- **Cambiar rangos de dificultad**: en el objeto `levels`
- **Colores**: edita las variables CSS al principio de `style.css`

## 📄 Licencia

Libre para usar en clase, modificar y compartir.
