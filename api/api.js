// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Defines un pequeño array con usuarios de ejemplo
const usuarios = [
  {
    id: 1,
    nombre: 'Rodrigo',
    apellidos: 'Alcantara',
    urlImagen: '/media/1.jpeg',
    fechaNacimiento: '2004-05-15',
    correo: 'RodrigoAlcantara@cpilosenlaces.com'
  },
  {
    id: 2,
    nombre: 'Evis',
    apellidos: 'Amponsah',
    urlImagen: '/media/2.jpeg',
    fechaNacimiento: '2006-10-30',
    correo: 'EvisAmponsah@cpilosenlaces.com'
  },
  {
    id: 3,
    nombre: 'Daniel',
    apellidos: 'Ionut',
    urlImagen: '/media/3.jpeg',
    fechaNacimiento: '2005-12-30',
    correo: 'DanielIonut@cpilosenlaces.com'
  },
  {
    id: 4,
    nombre: 'Cristian',
    apellidos: 'Ceamanos',
    urlImagen: '/media/4.jpeg',
    fechaNacimiento: '2004-01-15',
    correo: 'CristianCeamanos@cpilosenlaces.com'
  },
  {
    id: 5,
    nombre: 'Andres',
    apellidos: 'Dimidov',
    urlImagen: '/media/5.jpeg',
    fechaNacimiento: '2002-10-25',
    correo: 'AndresDimidov@cpilosenlaces.com'
  },
  {
    id: 6,
    nombre: 'Adberrahman',
    apellidos: 'Labiod',
    urlImagen: '/media/6.jpeg',
    fechaNacimiento: '2001-05-12',
    correo: 'AbderrahmanLabiod@cpilosenlaces.com'
  },
  {
    id: 7,
    nombre: 'Gonzalo',
    apellidos: 'Lázaro',
    urlImagen: '/media/7.jpeg',
    fechaNacimiento: '2000-10-01',
    correo: 'GonzaloLazaro@cpilosenlaces.com'
  },
  {
    id: 8,
    nombre: 'Noelia',
    apellidos: 'Orleans',
    urlImagen: '/media/8.jpeg',
    fechaNacimiento: '2006-10-08',
    correo: 'NoeliaOrleans@cpilosenlaces.com'
  },
  {
    id: 9,
    nombre: 'Sergio',
    apellidos: 'Ruiz-Peinado',
    urlImagen: '/media/9.jpg',
    fechaNacimiento: '2005-08-08',
    correo: 'SergioRuiz-Peinado@cpilosenlaces.com'
  },
  {
    id: 10,
    nombre: 'Jorge',
    apellidos: 'Ucendo',
    urlImagen: '/media/10.jpg',
    fechaNacimiento: '2004-10-25',
    correo: 'JorgeUcendo@cpilosenlaces.com'
  },
  {
    id: 11,
    nombre: 'Máximo',
    apellidos: 'Yuste',
    urlImagen: '/media/11.jpeg',
    fechaNacimiento: '2001-04-27',
    correo: 'MaximoJuste@cpilosenlaces.com'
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