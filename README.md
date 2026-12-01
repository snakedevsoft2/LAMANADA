# La Manada W

Página web de La Manada W.

## Actualizar la información

| Qué quieres cambiar                                   | Dónde                       |
|-------------------------------------------------------|-----------------------------|
| Tachar o liberar números                              | **`panel.html`** (o `numeros.js` a mano) |
| Sorteos: nombre, valor, lotería, fecha, premios, condiciones | `datos.js` → `sorteos` |
| Resultados y ganadores                                | `datos.js` → `resultados`   |
| WhatsApp, grupo de WhatsApp e Instagram               | `datos.js`                  |

No hace falta tocar `index.html`.

## Enlace para compartir cada sorteo

Cada sorteo tiene su propio enlace, que abre directo en su tabla de números:

- `https://snakedevsoft2.github.io/LAMANADA/#navidad`
- `https://snakedevsoft2.github.io/LAMANADA/#bendecidos`

La palabra después de `#` es el `id` del sorteo en `datos.js`. En la página, el botón **Compartir** de cada sorteo
lo envía por WhatsApp (en el celular) o lo copia (en el computador).

## Panel para tachar números

Abre `https://snakedevsoft2.github.io/LAMANADA/panel.html`, toca los números que ya se apartaron y pulsa **Guardar**.
El panel guarda en `numeros.js` dentro de GitHub y la página se actualiza sola en 1 o 2 minutos.

La primera vez pide una **clave de GitHub** (solo se guarda en ese celular o computador):

1. Con la cuenta dueña del repositorio, abre https://github.com/settings/personal-access-tokens/new
2. Nombre: «Panel La Manada W». Vencimiento: el que quieras.
3. **Repository access** → *Only select repositories* → **LAMANADA**.
4. **Permissions → Repository permissions → Contents** → **Read and write**.
5. **Generate token**, copia la clave (`github_pat_…`) y pégala en el panel.

Esa clave solo puede tocar este repositorio. Si se pierde el celular, bórrala en GitHub y crea otra.

## Archivos

| Archivo       | Qué es                                         |
|---------------|------------------------------------------------|
| `index.html`  | La página (diseño y funcionamiento)            |
| `panel.html`  | Panel privado para tachar números              |
| `datos.js`    | Sorteos, resultados y contacto                 |
| `numeros.js`  | Números apartados de cada sorteo (lo escribe el panel) |
| `logo.jpg`    | Logo principal                                 |
| `favicon.png` | Ícono de la pestaña del navegador              |
| `img/`        | Foto de Wirleys, afiches y comprobantes de ganadores |

Las carpetas `clientes/` y `Dueña/` son material original y **no se suben** (están en `.gitignore`),
porque algunas capturas muestran el celular de los ganadores.

## Publicar con GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
