# Proyecto final de Desarrollo de Interfaces (2º DAM)

Aplicación web que muestra los alumnos de la clase. Los datos vienen de una API en Node.js puro y se pintan con un cliente en React.

## Prototipo en Figma

![Prototipo en Figma](docs/figma.png)

[Ver el prototipo](https://www.figma.com/design/jpXeCUUX17silnnFlHQZXD/Dise%C3%B1o_React_Usuarios?node-id=0-1&t=MTMHYHKSFNqr4egv-1)

- Dos pantallas: inicio y lista de usuarios, conectadas por el botón.
- La tarjeta de usuario es un componente.
- Base importada desde HTML con html.to.design y ajustada en Figma.

## Estructura

| Carpeta | Contenido |
|---|---|
| `api` | Servidor con el módulo nativo `http` |
| `cliente` | Aplicación React creada con Vite |
| `componentes-usuarios` | Paquete reutilizable con los componentes |
| `docs` | Capturas |

## Componentes

| Componente | Función | Propiedades |
|---|---|---|
| `CargaUsuarios` | Pide los datos a la API y controla carga y errores | `url`, `onUsuarios` |
| `BotonCargar` | Botón que lanza la carga | `onClick`, `texto`, `disabled` |
| `ListaUsuarios` | Muestra los usuarios | `usuarios` |

## Cómo ejecutarlo

Requisitos: Node.js 20.19+ o 22.12+.

Terminal 1, la API (http://localhost:3000/api/usuarios):

```
cd api
node api.js
```

Terminal 2, el cliente (http://localhost:5173):

```
cd cliente
npm install
npm run dev
```

## Actualizar el paquete

```
cd componentes-usuarios
npm version patch --no-git-tag-version
npm pack
cd ../cliente
npm install ../componentes-usuarios/componentes-usuarios-X.Y.Z.tgz
```

Se sustituye `X.Y.Z` por la versión nueva y se reinicia el cliente.

## CORS

El cliente (puerto 5173) y la API (puerto 3000) son orígenes distintos. La API autoriza al cliente con la cabecera `Access-Control-Allow-Origin`.