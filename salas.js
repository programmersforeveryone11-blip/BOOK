/* ============================================================
   salas.js — Catálogo de Salas para BOOK Social Site
   ============================================================ */
   (function (global) {
    'use strict';
  
    const ROOMS = [
      // 1. Pradera Verde
      {
        id: 'pradera',
        name: 'Pradera Verde',
        tag: 'Pública',
        desc: 'Césped abierto junto al lago y montañas bajo cielo azul.',
        bgImageUrl: 'Spayn - Reebot 2027 Fondo 4.jpg',
        walkBounds: { minX: 250, maxX: 1345, minY: 420, maxY: 775 },
        spawn: { x: 760, y: 590 }
      },
      // 2. Terraza Tradicional
      {
        id: 'terraza',
        name: 'Terraza de Madera',
        tag: 'Chill',
        desc: 'Pasillo tradicional de madera con vista al jardín.',
        bgImageUrl: 'terraza-tradicional.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 400, maxY: 580 },
        spawn: { x: 700, y: 500 }
      },
      // 3. Escuela Pasillo
      {
        id: 'escuela',
        name: 'Pasillo Escolar',
        tag: 'Urbano',
        desc: 'Casilleros, escaleras y el bullicio entre clases.',
        bgImageUrl: 'escuela-pasillo.jpg',
        walkBounds: { minX: 150, maxX: 1200, minY: 450, maxY: 750 },
        spawn: { x: 700, y: 600 }
      },
      // 4. Calle Residencial
      {
        id: 'calle',
        name: 'Calle Residencial',
        tag: 'Urbano',
        desc: 'Una tarde soleada junto a las macetas de la acera.',
        bgImageUrl: 'calle-residencial.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 500, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 5. Puente Nave
      {
        id: 'puente',
        name: 'Puente Espacial',
        tag: 'Sci-Fi',
        desc: 'Ventanal al cosmos y butacas de mando.',
        bgImageUrl: 'puente-nave.jpg',
        walkBounds: { minX: 150, maxX: 1250, minY: 480, maxY: 750 },
        spawn: { x: 700, y: 600 }
      },
      // 6. Árbol Neón
      {
        id: 'sakura',
        name: 'Árbol de Neón',
        tag: 'Mágico',
        desc: 'Sakura cyberpunk iluminado en la noche.',
        bgImageUrl: 'arbol-neon.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 450, maxY: 760 },
        spawn: { x: 700, y: 620 }
      },
      // 7. Biblioteca Editorial
      {
        id: 'biblioteca',
        name: 'Biblioteca Editorial',
        tag: 'Chill',
        desc: 'Estanterías infinitas con lámparas cálidas.',
        bgImageUrl: 'biblioteca.jpg',
        walkBounds: { minX: 50, maxX: 1350, minY: 550, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 8. Dormitorio Retro
      {
        id: 'dormitorio',
        name: 'Dormitorio Retro',
        tag: 'Privada',
        desc: 'Cama grande, alfombra naranja y luz cálida.',
        bgImageUrl: 'dormitorio-retro.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 480, maxY: 760 },
        spawn: { x: 700, y: 600 }
      },
      // 9. Pasillo Cristal
      {
        id: 'cristal',
        name: 'Pasillo de Cristal',
        tag: 'Sci-Fi',
        desc: 'Domos brillantes y ciudad futurista.',
        bgImageUrl: 'pasillo-cristal.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 450, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 10. Sala Cuántica
      {
        id: 'cuantica',
        name: 'Sala Cuántica',
        tag: 'Sci-Fi',
        desc: 'Portal destrozado en una habitación metálica.',
        bgImageUrl: 'sala-cuantica.jpg',
        walkBounds: { minX: 150, maxX: 1250, minY: 450, maxY: 750 },
        spawn: { x: 700, y: 600 }
      },
      // 11. Búnker
      {
        id: 'bunker',
        name: 'Búnker de Suministros',
        tag: 'Sci-Fi',
        desc: 'Cajas misteriosas y asientos de espera.',
        bgImageUrl: 'bunker.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 450, maxY: 750 },
        spawn: { x: 700, y: 600 }
      },
      // 12. Laboratorio
      {
        id: 'laboratorio',
        name: 'Laboratorio Secreto',
        tag: 'Sci-Fi',
        desc: 'Pantallas, reloj gigante y tubos de ensayo.',
        bgImageUrl: 'laboratorio.jpg',
        walkBounds: { minX: 50, maxX: 1350, minY: 500, maxY: 760 },
        spawn: { x: 700, y: 620 }
      },
      // 13. Enfermería
      {
        id: 'enfermeria',
        name: 'Sala de Crioterapia',
        tag: 'Sci-Fi',
        desc: 'Cápsulas de descanso futuristas.',
        bgImageUrl: 'enfermeria.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 450, maxY: 750 },
        spawn: { x: 700, y: 600 }
      },
      // 14. Tienda Pixel
      {
        id: 'tienda',
        name: 'Tienda Pixel Art',
        tag: 'Pixel',
        desc: 'Una tienda de barrio estilo 16 bits.',
        bgImageUrl: 'tienda-pixel.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 480, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 15. Callejón de Noche
      {
        id: 'callejon',
        name: 'Callejón Nocturno',
        tag: 'Urbano',
        desc: 'Máquinas expendedoras bajo las luces cálidas.',
        bgImageUrl: 'callejon-nocturno.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 450, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 16. Cuarto Vacío
      {
        id: 'cuarto',
        name: 'Cuarto Vacío',
        tag: 'Privada',
        desc: 'Solo una ventana y piso de madera.',
        bgImageUrl: 'cuarto-vacio.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 480, maxY: 780 },
        spawn: { x: 700, y: 650 }
      },
      // 17. Supermercado
      {
        id: 'supermercado',
        name: 'Supermercado',
        tag: 'Urbano',
        desc: 'Pasillos llenos de productos de colores.',
        bgImageUrl: 'supermercado.jpg',
        walkBounds: { minX: 100, maxX: 1300, minY: 480, maxY: 780 },
        spawn: { x: 700, y: 650 }
      }
    ];
  
    // Caché de imágenes para que se carguen rápido al cambiar de sala
    const imageCache = {};
  
    function getBackgroundImage(room) {
      if (!imageCache[room.id]) {
        const img = new Image();
        img.src = room.bgImageUrl;
        imageCache[room.id] = img;
      }
      return imageCache[room.id];
    }
  
    // API pública para users.html
    global.BOOK_SALAS = {
      getAll: () => ROOMS,
      get: (id) => ROOMS.find(r => r.id === id) || ROOMS[0],
      getBackgroundImage: getBackgroundImage,
      add: (newRoom) => {
        ROOMS.push(newRoom);
      }
    };
  
  })(window);