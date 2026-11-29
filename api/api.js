// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Defines un pequeño array con usuarios de ejemplo
const usuarios = [
  {
    id: 1,
    nombre: 'Rodrigo',
    apellidos: 'Alcantara',
    urlImagen: '/media/1.jpeg',
    fechaNacimiento: '1990-05-15'
  },
  {
    id: 2,
    nombre: 'Evis',
    apellidos: 'Amponsah',
    urlImagen: '/media/2.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 3,
    nombre: 'Daniel',
    apellidos: 'Ionut',
    urlImagen: '/media/3.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 4,
    nombre: 'Cristian',
    apellidos: 'Ceamanos',
    urlImagen: '/media/4.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 5,
    nombre: 'Andres',
    apellidos: 'Dimidov',
    urlImagen: '/media/5.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 6,
    nombre: 'Adberrahman',
    apellidos: 'Labiod',
    urlImagen: '/media/6.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 7,
    nombre: 'Gonzalo',
    apellidos: 'Lázaro',
    urlImagen: '/media/7.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 8,
    nombre: 'Noelia',
    apellidos: 'Orleans',
    urlImagen: '/media/8.jpeg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 9,
    nombre: 'Sergio',
    apellidos: 'Ruiz-Peinado',
    urlImagen: '/media/9.jpg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 10,
    nombre: 'Jorge',
    apellidos: 'Ucendo',
    urlImagen: '/media/10.jpg',
    fechaNacimiento: '1985-10-30'
  },
  {
    id: 11,
    nombre: 'Máximo',
    apellidos: 'Yuste',
    urlImagen: '/media/11.jpeg',
    fechaNacimiento: '1985-10-30'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});