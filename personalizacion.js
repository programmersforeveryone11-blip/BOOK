(function (global) {
  'use strict';

  const STORAGE_KEY = 'book_luizabeths_character_v3';

  // Paleta base para dibujar a mano (carita personalizada, trazos o pintura libre)
  const COLOR_PALETTE = [
    '#0a0a0a', '#ffffff', '#2563eb', '#4f46e5', '#7c3aed',
    '#db2777', '#e11d48', '#ea580c', '#eab308', '#16a34a',
    '#06b6d4', '#854d0e'
  ];

  // Opciones modulares para "Personita por ahora" (Hombre / Mujer, cabellos, faldas, colores, accesorios y LED Android)
  const MODULAR_OPTIONS = {
    genderStyles: [
      { id: 'unisex', label: 'Neutral' },
      { id: 'female', label: 'Mujer' },
      { id: 'male', label: 'Hombre' }
    ],
    hairStyles: [
      { id: 'short_boy', label: 'Corto Chico', gender: 'male' },
      { id: 'spiky_boy', label: 'Picos Chico', gender: 'male' },
      { id: 'side_part_boy', label: 'De Lado Chico', gender: 'male' },
      { id: 'curly_boy', label: 'Rizos Chico', gender: 'male' },
      { id: 'long_girl', label: 'Largo Chica', gender: 'female' },
      { id: 'bun_girl', label: 'Moño Chica', gender: 'female' },
      { id: 'pigtails_girl', label: 'Coletas Chica', gender: 'female' },
      { id: 'wavy_bob_girl', label: 'Ondulado Chica', gender: 'female' },
      { id: 'bald', label: 'Calvo', gender: 'unisex' }
    ],
    shirts: [
      { id: 'tee_blue', label: 'Azul', color: '#2563eb', accent: '#1d4ed8' },
      { id: 'tee_rose', label: 'Rosa', color: '#ec4899', accent: '#be185d' },
      { id: 'hoodie_amber', label: 'Ámbar', color: '#f59e0b', accent: '#b45309' },
      { id: 'tee_emerald', label: 'Esmeralda', color: '#10b981', accent: '#047857' },
      { id: 'tee_violet', label: 'Violeta', color: '#8b5cf6', accent: '#6d28d9' },
      { id: 'tee_crimson', label: 'Rojo', color: '#ef4444', accent: '#b91c1c' },
      { id: 'tee_sky', label: 'Celeste', color: '#38bdf8', accent: '#0284c7' },
      { id: 'tee_charcoal', label: 'Carbón', color: '#334155', accent: '#0f172a' }
    ],
    bottoms: [
      { id: 'pants_denim', label: 'Pantalón', type: 'pants', color: '#1e3a8a' },
      { id: 'pants_cargo', label: 'Cargo', type: 'pants', color: '#4d7c0f' },
      { id: 'skirt_plaid', label: 'Falda Rosa', type: 'skirt', color: '#db2777' },
      { id: 'skirt_pleated', label: 'Falda Plisada', type: 'skirt', color: '#7c3aed' },
      { id: 'skirt_denim', label: 'Falda Mezclilla', type: 'skirt', color: '#2563eb' },
      { id: 'skirt_mint', label: 'Falda Menta', type: 'skirt', color: '#0d9488' }
    ],
    dresses: [
      { id: 'none', label: 'Sin vestido', color: null },
      { id: 'dress_mint', label: 'Vestido Menta', color: '#10b981' },
      { id: 'dress_lilac', label: 'Vestido Lila', color: '#a855f7' },
      { id: 'dress_coral', label: 'Vestido Coral', color: '#fb7185' },
      { id: 'dress_sun', label: 'Vestido Sol', color: '#facc15' },
      { id: 'dress_navy', label: 'Vestido Marino', color: '#1d4ed8' }
    ],
    shoes: [
      { id: 'black', label: 'Negros', color: '#111827' },
      { id: 'red', label: 'Rojos', color: '#dc2626' },
      { id: 'white', label: 'Blancos', color: '#f8fafc' },
      { id: 'cyan', label: 'Celestes', color: '#06b6d4' }
    ],
    accessories: [
      { id: 'earrings', label: 'Aretes' },
      { id: 'collar', label: 'Corrar / Collar' },
      { id: 'cap', label: 'Gorra' },
      { id: 'pin', label: 'Pin' },
      { id: 'glasses', label: 'Lentes' }
    ],
    androidLedColors: [
      { id: 'none', label: 'Sin LED', color: null },
      { id: 'blue', label: 'Azul', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.85)' },
      { id: 'red', label: 'Rojo', color: '#ef4444', glow: 'rgba(239, 68, 68, 0.85)' },
      { id: 'green', label: 'Verde', color: '#22c55e', glow: 'rgba(34, 197, 94, 0.85)' }
    ],
    handItems: [
      { id: 'none', label: 'Nada' },
      { id: 'toy_sword', label: 'Espada juguete' },
      { id: 'flower', label: 'Flor' }
    ],
    skinPresets: [
      { id: 'fair', label: 'Claro', color: '#fde68a' },
      { id: 'peach', label: 'Durazno', color: '#fed7aa' },
      { id: 'warm', label: 'Canela', color: '#eab308' },
      { id: 'tan', label: 'Bronceado', color: '#d97706' },
      { id: 'deep', label: 'Oscuro', color: '#92400e' },
      { id: 'cocoa', label: 'Cacao', color: '#451a03' }
    ]
  };

  /**
   * Dibuja una boca animada cuando el personaje está hablando.
   * Alterna entre abierta y cerrada usando Math.sin(timeSec * 10).
   */
  function drawMouth(ctx, x, y, width, isTalking, timeSec, strokeColor = '#0a0a0a', fillColor = '#fb7185') {
    try {
      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = fillColor;
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const talkWave = isTalking ? Math.sin(timeSec * 10) : -1;
      const isMouthOpen = isTalking && talkWave > 0.05;

      if (isMouthOpen) {
        const openness = 0.45 + 0.55 * Math.max(0, talkWave);
        const radiusX = Math.max(3.5, width * 0.55);
        const radiusY = Math.max(2.6, width * 0.45 * openness);

        ctx.beginPath();
        ctx.ellipse(x, y + 1.2, radiusX, radiusY, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(3.5, width * 0.5), 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }

      ctx.restore();
    } catch (err) {
      console.warn('Error en drawMouth:', err);
    }
  }

  // 3 caritas programadas con código (Canvas 2D) con soporte de animación al hablar
  const CODE_FACES = [
    {
      id: 'tierna',
      label: 'Carita 1 · Tierna',
      draw(ctx, cx, cy, scale = 1, isTalking = false, timeSec = 0) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.fillStyle = '#0a0a0a';
        ctx.strokeStyle = '#0a0a0a';
        ctx.lineWidth = 2.4 * scale;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.arc(-8, -2, 3.2, 0, Math.PI * 2);
        ctx.arc(8, -2, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-9, -3.2, 1.1, 0, Math.PI * 2);
        ctx.arc(7, -3.2, 1.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
        ctx.beginPath();
        ctx.ellipse(-12, 3.5, 3.5, 2, 0, 0, Math.PI * 2);
        ctx.ellipse(12, 3.5, 3.5, 2, 0, 0, Math.PI * 2);
        ctx.fill();

        drawMouth(ctx, 0, 2.5, 8.5, isTalking, timeSec, '#0a0a0a', '#fb7185');
        ctx.restore();
      }
    },
    {
      id: 'chill',
      label: 'Carita 2 · Chill',
      draw(ctx, cx, cy, scale = 1, isTalking = false, timeSec = 0) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.strokeStyle = '#0a0a0a';
        ctx.fillStyle = '#0a0a0a';
        ctx.lineWidth = 2.5 * scale;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(-11, -2);
        ctx.lineTo(-5, -2);
        ctx.moveTo(5, -2);
        ctx.lineTo(11, -2);
        ctx.stroke();

        if (isTalking && Math.sin(timeSec * 10) > 0.05) {
          drawMouth(ctx, 0, 4.5, 7.5, true, timeSec, '#0a0a0a', '#fb7185');
        } else {
          ctx.beginPath();
          ctx.moveTo(-4, 5);
          ctx.lineTo(4, 5);
          ctx.stroke();
        }
        ctx.restore();
      }
    },
    {
      id: 'feliz',
      label: 'Carita 3 · Feliz',
      draw(ctx, cx, cy, scale = 1, isTalking = false, timeSec = 0) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.strokeStyle = '#0a0a0a';
        ctx.fillStyle = '#0a0a0a';
        ctx.lineWidth = 2.4 * scale;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.arc(-8, -1, 4, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(8, -1, 4, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();

        const mouthScale = isTalking ? (0.75 + 0.45 * Math.max(0, Math.sin(timeSec * 10))) : 1;
        ctx.beginPath();
        ctx.arc(0, 2.5, 5.5, 0, Math.PI);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.ellipse(0, 5.5, 2.8, Math.max(1.2, 2.6 * mouthScale), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  ];

  // Estado por defecto del personaje
  const defaultState = {
    nickname: 'Personita',
    mode: 'silhouette', // 'silhouette' | 'handpaint' | 'modular' | 'uploadedAvatar' | 'moritaBlueberry' | 'manzanita' | 'tomato' | 'uvita' | 'perejil' | 'cereza'
    faceIndex: 0,
    brushType: 'normal', // 'normal' | 'rough' | 'marker' | 'wave' | 'fade'
    brushColor: '#2563eb',
    brushSize: 6,
    handpaintDataUrl: null,
    handpaintStrokes: [],
    customFaceStrokes: [],
    customFaceColor: '#0a0a0a',
    customFaceSize: 4,
    modular: {
      gender: 'unisex',
      hair: 0,
      faceIndex: 0,
      useCustomFace: false,
      shirt: 0,
      bottom: 0,
      dress: 0,
      shoes: 0,
      accessories: [],
      androidLed: 'none',
      handItem: 0,
      skin: 0,
      customSkinColor: '#fde68a',
      useCustomSkin: false
    },
    uploadedAvatarDataUrl: null,
    uploadedAvatarName: '',
    uploadedAvatarScale: 1,
    moritaCutoutUrl: null
  };

  let state = loadState();
  let modalEl = null;
  let previewCanvas = null;
  let previewCtx = null;
  let drawCanvas = null;
  let drawCtx = null;
  let faceDrawCanvas = null;
  let faceDrawCtx = null;
  let isDrawingHandpaint = false;
  let isDrawingCustomFace = false;
  let currentStroke = null;
  let currentFaceStroke = null;
  let activeSection = 'handpaint'; // 'handpaint' | 'modular' | 'uploadedAvatar'
  let testWalkActive = true; // Activado por defecto para que se note la animación de caminar al probar
  let testTalkActive = false;
  let eraserActive = false;
  let isErasingUploaded = false;
  let animFrameId = null;
  let onSaveCallback = null;

  function sanitizeStrokes(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList.map((st) => ({
      ...st,
      points: Array.isArray(st.points) ? st.points.map((p) => ({ ...p })) : []
    }));
  }

  function sanitizeState(rawObj = {}) {
    const merged = {
      ...defaultState,
      ...rawObj,
      modular: {
        ...defaultState.modular,
        ...(rawObj && rawObj.modular ? rawObj.modular : {}),
        accessories: Array.isArray(rawObj && rawObj.modular && rawObj.modular.accessories)
          ? [...rawObj.modular.accessories]
          : [...defaultState.modular.accessories]
      },
      handpaintStrokes: sanitizeStrokes(rawObj && rawObj.handpaintStrokes),
      customFaceStrokes: sanitizeStrokes(rawObj && rawObj.customFaceStrokes)
    };

    if (merged.mode === 'floatingHead') {
      merged.mode = 'modular';
    }

    const scaleNum = Number(merged.uploadedAvatarScale);
    merged.uploadedAvatarScale = Number.isFinite(scaleNum)
      ? Math.min(2, Math.max(0.5, scaleNum))
      : 1;

    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return sanitizeState();
      return sanitizeState(JSON.parse(raw));
    } catch (err) {
      console.warn('No se pudo cargar el estado desde localStorage:', err);
      return sanitizeState();
    }
  }

  function persistState() {
    try {
      const snapshot = getCharacterState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch (err) {
      console.warn('No se pudo guardar en localStorage:', err);
    }
  }

  /**
   * Elimina el fondo blanco (y halos blancos cercanos) de una imagen usando flood-fill
   * desde los bordes para que el interior de la fruta/personaje no se borre por error.
   */
  function removeWhiteBackgroundFloodFill(imgOrCanvas, tolerance = 38) {
    try {
      const w = imgOrCanvas.naturalWidth || imgOrCanvas.width;
      const h = imgOrCanvas.naturalHeight || imgOrCanvas.height;
      const workCanvas = document.createElement('canvas');
      workCanvas.width = w;
      workCanvas.height = h;
      const ctx = workCanvas.getContext('2d');
      ctx.drawImage(imgOrCanvas, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const isWhiteish = (idx) => {
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        if (a === 0) return true;
        return r >= 255 - tolerance && g >= 255 - tolerance && b >= 255 - tolerance;
      };

      const enqueue = (x, y) => {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        const pos = y * w + x;
        if (visited[pos]) return;
        const idx = pos * 4;
        if (isWhiteish(idx)) {
          visited[pos] = 1;
          queue[tail++] = pos;
        }
      };

      for (let x = 0; x < w; x++) {
        enqueue(x, 0);
        enqueue(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        enqueue(0, y);
        enqueue(w - 1, y);
      }

      while (head < tail) {
        const pos = queue[head++];
        const x = pos % w;
        const y = (pos - x) / w;
        const idx = pos * 4;
        data[idx + 3] = 0;

        enqueue(x + 1, y);
        enqueue(x - 1, y);
        enqueue(x, y + 1);
        enqueue(x, y - 1);
      }

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const pos = y * w + x;
          const idx = pos * 4;
          if (data[idx + 3] > 0) {
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            if (r > 225 && g > 225 && b > 235) {
              const touchesTransparent =
                data[((y - 1) * w + x) * 4 + 3] === 0 ||
                data[((y + 1) * w + x) * 4 + 3] === 0 ||
                data[(y * w + (x - 1)) * 4 + 3] === 0 ||
                data[(y * w + (x + 1)) * 4 + 3] === 0;
              if (touchesTransparent) {
                data[idx + 3] = Math.round(data[idx + 3] * 0.25);
              }
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      return workCanvas;
    } catch (err) {
      console.warn('Error en removeWhiteBackgroundFloodFill:', err);
      return imgOrCanvas;
    }
  }

  /**
   * Genera una textura base realista de blueberry con fondo blanco removido.
   */
  function buildMoritaSourceCanvas() {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 160;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);

    const grad = ctx.createRadialGradient(62, 58, 12, 80, 86, 62);
    grad.addColorStop(0, '#60a5fa');
    grad.addColorStop(0.45, '#2563eb');
    grad.addColorStop(0.85, '#1e1b4b');
    grad.addColorStop(1, '#0f172a');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(80, 86, 54, 48, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#172554';
    ctx.beginPath();
    ctx.moveTo(56, 43);
    ctx.lineTo(64, 31);
    ctx.lineTo(74, 40);
    ctx.lineTo(82, 29);
    ctx.lineTo(92, 40);
    ctx.lineTo(102, 32);
    ctx.lineTo(104, 45);
    ctx.quadraticCurveTo(80, 52, 56, 43);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(60, 68, 14, 8, -0.45, 0, Math.PI * 2);
    ctx.fill();

    return removeWhiteBackgroundFloodFill(c, 32);
  }

  let moritaCleanCanvas = null;
  function getMoritaCleanCanvas() {
    if (!moritaCleanCanvas) {
      moritaCleanCanvas = buildMoritaSourceCanvas();
    }
    return moritaCleanCanvas;
  }

  /**
   * Dibuja piernitas animadas al estilo de Morita Blueberry para los personajes fruta.
   */
  function drawFruitLegs(ctx, walkPhase, legTopY = 18, legHeight = 16, strokeWidth = 4) {
    const legSwing = Math.sin(walkPhase) * 16;
    ctx.save();
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.save();
    ctx.translate(-11, legTopY);
    ctx.rotate((legSwing * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-2, legHeight);
    ctx.lineTo(-7, legHeight);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(11, legTopY);
    ctx.rotate((-legSwing * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(2, legHeight);
    ctx.lineTo(7, legHeight);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  /**
   * Dibuja la carita personalizada dibujada por el usuario dentro de la cabeza.
   */
  function drawCustomFaceOverlay(ctx, cx, cy, scale, strokes, isTalking = false, timeSec = 0) {
    if (!Array.isArray(strokes) || strokes.length === 0) return;

    ctx.save();
    ctx.translate(cx - 18 * scale, cy - 15 * scale);
    const factor = (36 * scale) / 160;
    ctx.scale(factor, factor);

    strokes.forEach((st) => {
      if (!st.points || st.points.length === 0) return;
      ctx.save();
      ctx.strokeStyle = st.color || '#0a0a0a';
      ctx.fillStyle = st.color || '#0a0a0a';
      ctx.lineWidth = st.size || 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (st.points.length === 1) {
        ctx.beginPath();
        ctx.arc(st.points[0].x, st.points[0].y, (st.size || 4) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    });

    if (isTalking) {
      drawMouth(ctx, 80, 114, 24, true, timeSec, '#0a0a0a', '#fb7185');
    }

    ctx.restore();
  }

  /**
   * Dibuja el LED tipo androide (Detroit: Become Human) a un lado de la sien/ceja.
   */
  function drawAndroidLedDot(ctx, ledId, timeSec = 0) {
    const ledObj = MODULAR_OPTIONS.androidLedColors.find((item) => item.id === ledId);
    if (!ledObj || !ledObj.color) return;

    ctx.save();
    const pulse = 0.78 + 0.22 * Math.sin(timeSec * 5);
    ctx.globalAlpha = pulse;

    // Halo luminoso sutil del circulito LED
    ctx.fillStyle = ledObj.glow || ledObj.color;
    ctx.beginPath();
    ctx.arc(17.5, -35, 5.2, 0, Math.PI * 2);
    ctx.fill();

    // Circulito LED sólido a un lado de la sien/ceja
    ctx.globalAlpha = 1;
    ctx.fillStyle = ledObj.color;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(17.5, -35, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Brillo central diminuto
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(16.6, -36, 1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Dibuja la silueta de personita estilo dibujo con contorno negro grueso.
   */
  function drawSilhouetteBase(ctx, cx, cy, scale, walkPhase, faceIdx, isTalking = false, timeSec = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bob = Math.abs(Math.sin(walkPhase)) * -4.5;
    const legSwing = Math.sin(walkPhase) * 12;

    ctx.translate(0, bob);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0a0a0a';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 5;

    ctx.save();
    ctx.translate(-11, 24);
    ctx.rotate((legSwing * Math.PI) / 180);
    ctx.beginPath();
    ctx.roundRect(-6, 0, 12, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(11, 24);
    ctx.rotate((-legSwing * Math.PI) / 180);
    ctx.beginPath();
    ctx.roundRect(-6, 0, 12, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(-22, 2);
    ctx.rotate(((18 - legSwing * 0.7) * Math.PI) / 180);
    ctx.beginPath();
    ctx.roundRect(-14, -5, 16, 10, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(22, 2);
    ctx.rotate(((-18 + legSwing * 0.7) * Math.PI) / 180);
    ctx.beginPath();
    ctx.roundRect(-2, -5, 16, 10, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.roundRect(-18, -4, 36, 32, 14);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -28, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const face = CODE_FACES[faceIdx % CODE_FACES.length] || CODE_FACES[0];
    face.draw(ctx, 0, -27, 0.95, isTalking, timeSec);

    ctx.restore();
  }

  /**
   * Dibuja el modo "Personita por ahora" (modular) con animación de caminar fluida,
   * cabello masculino/femenino, carita o carita dibujada, múltiples faldas y vestidos,
   * colores variados, accesorios (aretes, collar, gorra, pin, lentes) y LED Android.
   */
  function drawModularAvatar(ctx, cx, cy, scale, walkPhase, timeSec, modularCfg = {}, isTalking = false, customFaceStrokes = []) {
    const mod = {
      ...defaultState.modular,
      ...modularCfg,
      accessories: Array.isArray(modularCfg && modularCfg.accessories)
        ? modularCfg.accessories
        : []
    };

    const presetSkin = MODULAR_OPTIONS.skinPresets[mod.skin % MODULAR_OPTIONS.skinPresets.length] || MODULAR_OPTIONS.skinPresets[0];
    const skinColor = mod.useCustomSkin && mod.customSkinColor ? mod.customSkinColor : presetSkin.color;

    const hairObj = MODULAR_OPTIONS.hairStyles[mod.hair % MODULAR_OPTIONS.hairStyles.length] || MODULAR_OPTIONS.hairStyles[0];
    const shirtObj = MODULAR_OPTIONS.shirts[mod.shirt % MODULAR_OPTIONS.shirts.length] || MODULAR_OPTIONS.shirts[0];
    const bottomObj = MODULAR_OPTIONS.bottoms[mod.bottom % MODULAR_OPTIONS.bottoms.length] || MODULAR_OPTIONS.bottoms[0];
    const dressObj = MODULAR_OPTIONS.dresses[mod.dress % MODULAR_OPTIONS.dresses.length] || MODULAR_OPTIONS.dresses[0];
    const shoeObj = MODULAR_OPTIONS.shoes[mod.shoes % MODULAR_OPTIONS.shoes.length] || MODULAR_OPTIONS.shoes[0];
    const handObj = MODULAR_OPTIONS.handItems[mod.handItem % MODULAR_OPTIONS.handItems.length] || MODULAR_OPTIONS.handItems[0];

    const hairColor = mod.gender === 'male' ? '#29170d' : mod.gender === 'female' ? '#4a2511' : '#3f2314';

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Animación de caminar: rebote vertical, balanceo de piernas, brazos y sutil inclinación
    const isWalking = Math.abs(Math.sin(walkPhase)) > 0.04;
    const bob = isWalking ? Math.abs(Math.sin(walkPhase)) * -5.2 : Math.sin(timeSec * 2) * 1.2;
    const legSwing = Math.sin(walkPhase) * 16;
    const lean = isWalking ? Math.cos(walkPhase) * 0.035 : 0;

    ctx.translate(0, bob);
    ctx.rotate(lean);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;

    // Cabello largo trasero o coletas de chica
    if (hairObj.id === 'long_girl' || hairObj.id === 'wavy_bob_girl') {
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.roundRect(-24, -46, 48, hairObj.id === 'long_girl' ? 50 : 34, 18);
      ctx.fill();
      ctx.stroke();
    } else if (hairObj.id === 'pigtails_girl') {
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.ellipse(-27, -26, 8, 16, 0.25, 0, Math.PI * 2);
      ctx.ellipse(27, -26, 8, 16, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Pierna izquierda + zapato
    ctx.save();
    ctx.translate(-10, 22);
    ctx.rotate((legSwing * Math.PI) / 180);
    ctx.fillStyle = dressObj.color ? skinColor : (bottomObj.type === 'pants' ? bottomObj.color : skinColor);
    ctx.beginPath();
    ctx.roundRect(-5.5, 0, 11, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = shoeObj.color;
    ctx.beginPath();
    ctx.roundRect(-8, 16, 15, 8, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Pierna derecha + zapato
    ctx.save();
    ctx.translate(10, 22);
    ctx.rotate((-legSwing * Math.PI) / 180);
    ctx.fillStyle = dressObj.color ? skinColor : (bottomObj.type === 'pants' ? bottomObj.color : skinColor);
    ctx.beginPath();
    ctx.roundRect(-5.5, 0, 11, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = shoeObj.color;
    ctx.beginPath();
    ctx.roundRect(-7, 16, 15, 8, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Brazo izquierdo
    ctx.save();
    ctx.translate(-20, 2);
    ctx.rotate(((22 - legSwing * 0.85) * Math.PI) / 180);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(-13, -4.5, 14, 9, 4.5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Brazo derecho + cosita en la mano
    ctx.save();
    ctx.translate(20, 2);
    ctx.rotate(((-22 + legSwing * 0.85) * Math.PI) / 180);
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.roundRect(-1, -4.5, 14, 9, 4.5);
    ctx.fill();
    ctx.stroke();

    if (handObj.id === 'toy_sword') {
      ctx.save();
      ctx.translate(12, -2);
      ctx.rotate(-0.45);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-2, 0, 10, 4);
      ctx.strokeRect(-2, 0, 10, 4);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(8, -4);
      ctx.lineTo(26, 2);
      ctx.lineTo(8, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (handObj.id === 'flower') {
      ctx.save();
      ctx.translate(13, -4);
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, -6);
      ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 1.6;
      for (let a = 0; a < 5; a++) {
        const ang = (a * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * 4, -8 + Math.sin(ang) * 4, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -8, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Torso (Camisa + Falda/Pantalón o Vestido)
    if (dressObj.color) {
      ctx.fillStyle = dressObj.color;
      ctx.beginPath();
      ctx.moveTo(-15, -4);
      ctx.lineTo(15, -4);
      ctx.lineTo(24, 28);
      ctx.lineTo(-24, 28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = shirtObj.color;
      ctx.beginPath();
      ctx.roundRect(-17, -4, 34, 24, 10);
      ctx.fill();
      ctx.stroke();

      // Pin en la camisa
      if (mod.accessories.includes('pin')) {
        ctx.fillStyle = '#facc15';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(9, 5, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 3.2;
      }

      if (bottomObj.type === 'skirt') {
        ctx.fillStyle = bottomObj.color;
        ctx.beginPath();
        ctx.moveTo(-16, 16);
        ctx.lineTo(16, 16);
        ctx.lineTo(23, 30);
        ctx.lineTo(-23, 30);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Pliegues decorativos de falda
        if (bottomObj.id === 'skirt_pleated') {
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-8, 17);
          ctx.lineTo(-10, 29);
          ctx.moveTo(0, 17);
          ctx.lineTo(0, 29);
          ctx.moveTo(8, 17);
          ctx.lineTo(10, 29);
          ctx.stroke();
          ctx.lineWidth = 3.2;
        }
      } else {
        ctx.fillStyle = bottomObj.color;
        ctx.beginPath();
        ctx.roundRect(-17, 16, 34, 11, 5);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Collar / Corrar en el cuello
    if (mod.accessories.includes('collar')) {
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -6, 9, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 3.2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 3.2;
    }

    // Cabeza
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(0, -28, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Aretes opcionales
    if (mod.accessories.includes('earrings')) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(-23, -24, 3.3, 0, Math.PI * 2);
      ctx.arc(23, -24, 3.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Carita programada o carita dibujada a mano
    if (mod.useCustomFace && Array.isArray(customFaceStrokes) && customFaceStrokes.length > 0) {
      drawCustomFaceOverlay(ctx, 0, -27, 1, customFaceStrokes, isTalking, timeSec);
    } else {
      const faceIdx = typeof mod.faceIndex === 'number' ? mod.faceIndex : state.faceIndex;
      const face = CODE_FACES[faceIdx % CODE_FACES.length] || CODE_FACES[0];
      face.draw(ctx, 0, -27, 0.9, isTalking, timeSec);
    }

    // Estilos de cabello superiores (chico, chica, moño, picos, etc.)
    ctx.fillStyle = hairColor;
    if (hairObj.id === 'short_boy') {
      ctx.beginPath();
      ctx.arc(0, -31, 22.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.quadraticCurveTo(10, -38, 0, -35);
      ctx.quadraticCurveTo(-10, -38, -22, -31);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hairObj.id === 'spiky_boy') {
      ctx.beginPath();
      ctx.moveTo(-21, -30);
      ctx.lineTo(-16, -47);
      ctx.lineTo(-8, -37);
      ctx.lineTo(0, -51);
      ctx.lineTo(8, -37);
      ctx.lineTo(16, -47);
      ctx.lineTo(21, -30);
      ctx.quadraticCurveTo(0, -38, -21, -30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hairObj.id === 'side_part_boy') {
      ctx.beginPath();
      ctx.arc(0, -31, 22.5, Math.PI, Math.PI * 2);
      ctx.quadraticCurveTo(6, -34, -14, -27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hairObj.id === 'curly_boy') {
      const curls = [-17, -9, 0, 9, 17];
      curls.forEach((cxCurl, idx) => {
        ctx.beginPath();
        ctx.arc(cxCurl, -44 - (idx % 2) * 3, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    } else if (hairObj.id === 'long_girl' || hairObj.id === 'wavy_bob_girl' || hairObj.id === 'pigtails_girl') {
      ctx.beginPath();
      ctx.arc(0, -31, 22.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hairObj.id === 'bun_girl') {
      ctx.beginPath();
      ctx.arc(0, -31, 22, Math.PI * 1.05, Math.PI * 1.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -54, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Accesorios: Lentes y Gorro
    if (mod.accessories.includes('glasses')) {
      ctx.strokeStyle = '#0f172a';
      ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-15, -33, 12, 9, 3);
      ctx.roundRect(3, -33, 12, 9, 3);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3, -29);
      ctx.lineTo(3, -29);
      ctx.stroke();
    }

    if (mod.accessories.includes('cap')) {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, -33, 22.5, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.roundRect(-6, -35, 32, 6, 3);
      ctx.fill();
      ctx.stroke();
    }

    // Puntito LED estilo Androide (Detroit: Become Human) a un lado de la sien
    drawAndroidLedDot(ctx, mod.androidLed, timeSec);

    ctx.restore();
  }

  /**
   * Dibuja a la Morita Blueberry con fondo ya recortado, bracitos negros sencillos,
   * carita tierna y piernitas que caminan suavemente.
   */
  function drawMoritaBlueberry(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const isMoving = Math.abs(Math.sin(walkPhase)) > 0.05;
    const bounce = isMoving ? Math.abs(Math.sin(walkPhase)) * -5 : Math.sin(timeSec * 2.2) * 1.5;
    const armWave = Math.cos(walkPhase) * 10;

    ctx.translate(0, bounce);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.6;

    ctx.save();
    ctx.translate(-26, -2);
    ctx.rotate(((-12 + armWave) * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-12, 6);
    ctx.lineTo(-10, 12);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(26, -2);
    ctx.rotate(((12 - armWave) * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(12, 6);
    ctx.lineTo(10, 12);
    ctx.stroke();
    ctx.restore();

    const berryCanvas = getMoritaCleanCanvas();
    ctx.drawImage(berryCanvas, -34, -36, 68, 62);

    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(-9, -4, 3.2, 0, Math.PI * 2);
    ctx.arc(9, -4, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-10, -5.2, 1.1, 0, Math.PI * 2);
    ctx.arc(8, -5.2, 1.1, 0, Math.PI * 2);
    ctx.fill();

    drawMouth(ctx, 0, 2, 8, isTalking, timeSec, '#090d16', '#fb7185');

    ctx.restore();
  }

  /**
   * 1. Manzanita ('manzanita'): Fruta roja limpia, carita carismática, piernitas.
   */
  function drawManzanita(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bounce = Math.abs(Math.sin(walkPhase)) * -4.5;
    ctx.translate(0, bounce);

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    // Tallo y hojita verde
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -23);
    ctx.quadraticCurveTo(3, -34, 8, -36);
    ctx.stroke();

    ctx.fillStyle = '#22c55e';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(9, -30, 8, 4.2, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cuerpo rojo limpio de manzanita (sin artefactos en los ojos)
    const grad = ctx.createRadialGradient(-7, -9, 5, 0, -1, 26);
    grad.addColorStop(0, '#ff6b6b');
    grad.addColorStop(0.55, '#ef4444');
    grad.addColorStop(1, '#991b1b');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, -1, 25, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Brillo limpio en la esquina superior izquierda (lejos de los ojos)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-14, -12, 3.6, 6.5, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Ojos limpios (izquierdo redondo, derecho guiñando)
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.arc(-8, -3, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(8, -2.5, 3.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.fillStyle = 'rgba(254, 202, 202, 0.7)';
    ctx.beginPath();
    ctx.ellipse(-12, 3, 3.4, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    drawMouth(ctx, 1, 3.5, 9, isTalking, timeSec, '#0a0a0a', '#fecaca');

    ctx.restore();
  }

  /**
   * 2. Tomato ('tomato'): Tomate rojo, carita enojona (cejas fruncidas), piernitas.
   */
  function drawTomato(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bounce = Math.abs(Math.sin(walkPhase)) * -4.5;
    ctx.translate(0, bounce);

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    const grad = ctx.createRadialGradient(-7, -9, 4, 0, -2, 27);
    grad.addColorStop(0, '#f87171');
    grad.addColorStop(0.6, '#dc2626');
    grad.addColorStop(1, '#7f1d1d');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, -1, 25, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#16a34a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(-10, -26);
    ctx.lineTo(-4, -18);
    ctx.lineTo(0, -29);
    ctx.lineTo(4, -18);
    ctx.lineTo(10, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0a0a0a';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(-8, -2, 3, 0, Math.PI * 2);
    ctx.arc(8, -2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-13, -9);
    ctx.lineTo(-4, -5);
    ctx.moveTo(13, -9);
    ctx.lineTo(4, -5);
    ctx.stroke();

    if (isTalking && Math.sin(timeSec * 10) > 0.05) {
      drawMouth(ctx, 0, 6.5, 7.5, true, timeSec, '#0a0a0a', '#fca5a5');
    } else {
      ctx.beginPath();
      ctx.arc(0, 8.5, 5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * 3. Uvita ('uvita'): Uvita morada limpia (sin raya blanca en la cara), carita muy tierna, piernitas.
   */
  function drawUvita(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bounce = Math.abs(Math.sin(walkPhase)) * -4.5;
    ctx.translate(0, bounce);

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    // Rabito verde arriba
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(4, -32, 9, -31);
    ctx.stroke();

    // Cuerpo de uvita morada limpio
    const grad = ctx.createRadialGradient(-6, -9, 4, 0, -2, 26);
    grad.addColorStop(0, '#c084fc');
    grad.addColorStop(0.55, '#7e22ce');
    grad.addColorStop(1, '#3b0764');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, -2, 22, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ojos grandes tiernos sin raya blanca extra encima de la cara
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.arc(-8.5, -3.5, 4.4, 0, Math.PI * 2);
    ctx.arc(8.5, -3.5, 4.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-9.8, -5, 1.5, 0, Math.PI * 2);
    ctx.arc(7.2, -5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(244, 114, 182, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-13, 2.5, 3.6, 2, 0, 0, Math.PI * 2);
    ctx.ellipse(13, 2.5, 3.6, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    drawMouth(ctx, 0, 3.5, 7.5, isTalking, timeSec, '#0a0a0a', '#fb7185');

    ctx.restore();
  }

  /**
   * 4. Perejil ('perejil'): Hoja verde, carita confundida, piernitas.
   */
  function drawPerejil(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bounce = Math.abs(Math.sin(walkPhase)) * -4.5;
    ctx.translate(0, bounce);

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    const grad = ctx.createRadialGradient(-4, -10, 5, 0, -2, 30);
    grad.addColorStop(0, '#4ade80');
    grad.addColorStop(0.65, '#16a34a');
    grad.addColorStop(1, '#14532d');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.quadraticCurveTo(16, -28, 21, -14);
    ctx.quadraticCurveTo(28, -4, 19, 8);
    ctx.quadraticCurveTo(14, 19, 0, 17);
    ctx.quadraticCurveTo(-14, 19, -19, 8);
    ctx.quadraticCurveTo(-28, -4, -21, -14);
    ctx.quadraticCurveTo(-16, -28, 0, -27);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 83, 45, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(0, 14);
    ctx.stroke();

    ctx.fillStyle = '#0a0a0a';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(-8, -5, 3.2, 0, Math.PI * 2);
    ctx.arc(8, -1, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-13, -11);
    ctx.lineTo(-4, -12);
    ctx.moveTo(4, -7);
    ctx.lineTo(13, -5);
    ctx.stroke();

    if (isTalking && Math.sin(timeSec * 10) > 0.05) {
      drawMouth(ctx, 0, 5.5, 7, true, timeSec, '#0a0a0a', '#bbf7d0');
    } else {
      ctx.beginPath();
      ctx.moveTo(-6, 6);
      ctx.quadraticCurveTo(-2, 3.5, 0, 6);
      ctx.quadraticCurveTo(2, 8.5, 6, 6);
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * 5. Cereza ('cereza'): Cereza roja limpia con tallo y hojita, carita feliz, piernitas.
   */
  function drawCereza(ctx, cx, cy, scale, walkPhase, timeSec, isTalking = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const bounce = Math.abs(Math.sin(walkPhase)) * -4.5;
    ctx.translate(0, bounce);

    drawFruitLegs(ctx, walkPhase, 18, 16, 4);

    // Tallo curvo limpio de cereza
    ctx.strokeStyle = '#3f6212';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.quadraticCurveTo(2, -36, 15, -39);
    ctx.stroke();

    // Hojita limpia en el tallo
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(8, -34, 7, 3.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cuerpo redondo limpio de cereza
    const grad = ctx.createRadialGradient(-6, -8, 4, 0, -1, 25);
    grad.addColorStop(0, '#fb7185');
    grad.addColorStop(0.55, '#e11d48');
    grad.addColorStop(1, '#881337');

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, -1, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Carita feliz limpia (^ ^)
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(-8.5, -3, 3.8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(8.5, -3, 3.8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    drawMouth(ctx, 0, 2.5, 8.5, isTalking, timeSec, '#0a0a0a', '#fda4af');

    ctx.restore();
  }

  /**
   * Renderiza los trazos guardados del usuario (incluyendo trazos con animación de onda
   * o aparición/desaparición suave).
   */
  function renderHandpaintOverlay(ctx, cx, cy, scale, timeSec) {
    const strokes = state.handpaintStrokes || [];
    if (!strokes.length && !state.handpaintDataUrl) return;

    ctx.save();
    ctx.translate(cx - 45 * scale, cy - 52 * scale);
    const factor = (90 * scale) / 240;
    ctx.scale(factor, factor);

    strokes.forEach((st) => {
      if (!st.points || st.points.length < 2) return;

      let alpha = 1;
      if (st.brushType === 'fade') {
        alpha = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(timeSec * 2.6 + (st.seed || 0)));
      } else if (st.brushType === 'marker') {
        alpha = 0.36;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
      ctx.strokeStyle = st.color || '#2563eb';
      ctx.fillStyle = st.color || '#2563eb';
      ctx.lineWidth = st.size || 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (st.brushType === 'wave') {
        ctx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          const waveOffset = Math.sin(timeSec * 6 + i * 0.45) * 3.5;
          if (i === 0) ctx.moveTo(p.x, p.y + waveOffset);
          else ctx.lineTo(p.x, p.y + waveOffset);
        }
        ctx.stroke();
      } else if (st.brushType === 'rough') {
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          const dots = 6;
          for (let d = 0; d < dots; d++) {
            const angle = ((d * 137.5 + i * 29) % 360) * (Math.PI / 180);
            const dist = ((d + i) % 3) * ((st.size || 6) * 0.35);
            ctx.fillRect(p.x + Math.cos(angle) * dist, p.y + Math.sin(angle) * dist, 2, 2);
          }
        }
      } else {
        ctx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    });

    ctx.restore();
  }

  /**
   * Función pública principal para dibujar cualquier avatar en el mundo o en vistas previas.
   * Soporta `isTalking` para animar la boca con Math.sin(timeSec * 10).
   */
  function drawWorldAvatar(ctx, opts = {}) {
    if (!ctx) return;

    try {
      const {
        x = 0,
        y = 0,
        scale = 1,
        walkPhase = 0,
        timeSec = performance.now() / 1000,
        isTalking = false,
        avatarState = state
      } = opts;

      const cfg = sanitizeState(avatarState);

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.beginPath();
      ctx.ellipse(0, 26, 22 * (1 - Math.abs(Math.sin(walkPhase)) * 0.15), 6, 0, 0, Math.PI * 2);
      ctx.fill();

      switch (cfg.mode) {
        case 'moritaBlueberry':
          drawMoritaBlueberry(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'manzanita':
          drawManzanita(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'tomato':
          drawTomato(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'uvita':
          drawUvita(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'perejil':
          drawPerejil(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'cereza':
          drawCereza(ctx, 0, 0, 1, walkPhase, timeSec, isTalking);
          break;
        case 'modular':
          drawModularAvatar(ctx, 0, 0, 1, walkPhase, timeSec, cfg.modular, isTalking, cfg.customFaceStrokes);
          if (cfg.handpaintStrokes && cfg.handpaintStrokes.length > 0) {
            renderHandpaintOverlay(ctx, 0, 0, 1, timeSec);
          }
          break;
        case 'uploadedAvatar': {
          if (cfg.uploadedAvatarDataUrl) {
            let cachedImg = drawWorldAvatar._uploadedCache[cfg.uploadedAvatarDataUrl];
            if (!cachedImg) {
              cachedImg = new Image();
              cachedImg.src = cfg.uploadedAvatarDataUrl;
              drawWorldAvatar._uploadedCache[cfg.uploadedAvatarDataUrl] = cachedImg;
            }
            const bob = Math.abs(Math.sin(walkPhase)) * -4;
            const imgScale = Number.isFinite(Number(cfg.uploadedAvatarScale))
              ? Number(cfg.uploadedAvatarScale)
              : 1;
            if (cachedImg.complete && cachedImg.naturalWidth > 0) {
              ctx.save();
              ctx.translate(0, -11 + bob);
              ctx.scale(imgScale, imgScale);
              ctx.drawImage(cachedImg, -30, -37, 60, 74);
              ctx.restore();
            } else {
              drawSilhouetteBase(ctx, 0, 0, 1, walkPhase, cfg.faceIndex, isTalking, timeSec);
            }
          } else {
            drawSilhouetteBase(ctx, 0, 0, 1, walkPhase, cfg.faceIndex, isTalking, timeSec);
          }
          break;
        }
        case 'handpaint':
          drawSilhouetteBase(ctx, 0, 0, 1, walkPhase, cfg.faceIndex, isTalking, timeSec);
          renderHandpaintOverlay(ctx, 0, 0, 1, timeSec);
          break;
        case 'silhouette':
        default:
          drawSilhouetteBase(ctx, 0, 0, 1, walkPhase, cfg.faceIndex, isTalking, timeSec);
          break;
      }

      ctx.restore();
    } catch (err) {
      console.warn('Error en drawWorldAvatar:', err);
      try { ctx.restore(); } catch (_) {}
    }
  }
  drawWorldAvatar._uploadedCache = {};

  /**
   * Renderiza el lienzo de carita personalizada (160x160) para dibujar tu propia carita.
   */
  function renderCustomFaceCanvas() {
    if (!faceDrawCanvas || !faceDrawCtx) return;
    const w = faceDrawCanvas.width;
    const h = faceDrawCanvas.height;

    faceDrawCtx.clearRect(0, 0, w, h);

    // Guía sutil de la cabeza
    const presetSkin = MODULAR_OPTIONS.skinPresets[state.modular.skin % MODULAR_OPTIONS.skinPresets.length] || MODULAR_OPTIONS.skinPresets[0];
    const skinCol = state.modular.useCustomSkin && state.modular.customSkinColor
      ? state.modular.customSkinColor
      : presetSkin.color;

    faceDrawCtx.save();
    faceDrawCtx.fillStyle = skinCol;
    faceDrawCtx.strokeStyle = 'rgba(0,0,0,0.22)';
    faceDrawCtx.lineWidth = 2;
    faceDrawCtx.beginPath();
    faceDrawCtx.arc(w / 2, h / 2, 66, 0, Math.PI * 2);
    faceDrawCtx.fill();
    faceDrawCtx.stroke();
    faceDrawCtx.restore();

    const list = [...(state.customFaceStrokes || [])];
    if (currentFaceStroke && currentFaceStroke.points.length > 0) {
      list.push(currentFaceStroke);
    }

    list.forEach((st) => {
      if (!st.points || st.points.length === 0) return;
      faceDrawCtx.save();
      faceDrawCtx.strokeStyle = st.color || '#0a0a0a';
      faceDrawCtx.fillStyle = st.color || '#0a0a0a';
      faceDrawCtx.lineWidth = st.size || 4;
      faceDrawCtx.lineCap = 'round';
      faceDrawCtx.lineJoin = 'round';

      if (st.points.length === 1) {
        faceDrawCtx.beginPath();
        faceDrawCtx.arc(st.points[0].x, st.points[0].y, (st.size || 4) / 2, 0, Math.PI * 2);
        faceDrawCtx.fill();
      } else {
        faceDrawCtx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          if (i === 0) faceDrawCtx.moveTo(p.x, p.y);
          else faceDrawCtx.lineTo(p.x, p.y);
        }
        faceDrawCtx.stroke();
      }
      faceDrawCtx.restore();
    });
  }

  /**
   * Renderiza el lienzo de dibujo a mano (240x240) con todos los pinceles activos.
   */
  function renderHandpaintCanvas(timeSec = performance.now() / 1000) {
    if (!drawCanvas || !drawCtx) return;
    const w = drawCanvas.width;
    const h = drawCanvas.height;

    drawCtx.clearRect(0, 0, w, h);

    drawCtx.fillStyle = '#fafafa';
    drawCtx.fillRect(0, 0, w, h);
    drawCtx.strokeStyle = 'rgba(0,0,0,0.05)';
    drawCtx.lineWidth = 1;
    for (let g = 0; g <= w; g += 24) {
      drawCtx.beginPath();
      drawCtx.moveTo(g, 0);
      drawCtx.lineTo(g, h);
      drawCtx.stroke();
      drawCtx.beginPath();
      drawCtx.moveTo(0, g);
      drawCtx.lineTo(w, g);
      drawCtx.stroke();
    }

    drawCtx.save();
    drawCtx.globalAlpha = 0.14;
    if (state.mode === 'modular') {
      drawModularAvatar(drawCtx, w / 2, h / 2 + 12, 2.1, 0, timeSec, state.modular, false, state.customFaceStrokes);
    } else {
      drawSilhouetteBase(drawCtx, w / 2, h / 2 + 12, 2.1, 0, state.faceIndex, false, timeSec);
    }
    drawCtx.restore();

    const allStrokes = [...(state.handpaintStrokes || [])];
    if (currentStroke && currentStroke.points.length > 0) {
      allStrokes.push(currentStroke);
    }

    allStrokes.forEach((st) => {
      if (!st.points || st.points.length === 0) return;

      let alpha = 1;
      if (st.brushType === 'fade') {
        alpha = 0.18 + 0.82 * (0.5 + 0.5 * Math.sin(timeSec * 3.2 + (st.seed || 0)));
      } else if (st.brushType === 'marker') {
        alpha = 0.36;
      }

      drawCtx.save();
      drawCtx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
      drawCtx.strokeStyle = st.color || '#2563eb';
      drawCtx.fillStyle = st.color || '#2563eb';
      drawCtx.lineWidth = st.size || 6;
      drawCtx.lineCap = 'round';
      drawCtx.lineJoin = 'round';

      if (st.points.length === 1) {
        const p = st.points[0];
        drawCtx.beginPath();
        drawCtx.arc(p.x, p.y, (st.size || 6) / 2, 0, Math.PI * 2);
        drawCtx.fill();
      } else if (st.brushType === 'wave') {
        drawCtx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          const waveY = Math.sin(timeSec * 6.5 + i * 0.45) * 4.5;
          if (i === 0) drawCtx.moveTo(p.x, p.y + waveY);
          else drawCtx.lineTo(p.x, p.y + waveY);
        }
        drawCtx.stroke();
      } else if (st.brushType === 'rough') {
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          const grains = 9;
          for (let g = 0; g < grains; g++) {
            const ang = ((g * 137.5 + i * 41) % 360) * (Math.PI / 180);
            const rad = ((g * 3 + i) % 5) * ((st.size || 6) * 0.28);
            drawCtx.fillRect(
              p.x + Math.cos(ang) * rad,
              p.y + Math.sin(ang) * rad,
              2.2,
              2.2
            );
          }
        }
      } else {
        drawCtx.beginPath();
        for (let i = 0; i < st.points.length; i++) {
          const p = st.points[i];
          if (i === 0) drawCtx.moveTo(p.x, p.y);
          else drawCtx.lineTo(p.x, p.y);
        }
        drawCtx.stroke();
      }

      drawCtx.restore();
    });

    state.handpaintDataUrl = drawCanvas.toDataURL('image/png');
  }

  /**
   * Renderiza el editor interactivo de la imagen subida con escala y borrador (destination-out).
   */
  function renderUploadedEditorCanvas() {
    if (!modalEl) return;
    const edCanvas = modalEl.querySelector('#bpUploadedEditorCanvas');
    if (!edCanvas) return;
    const eCtx = edCanvas.getContext('2d');
    const w = edCanvas.width;
    const h = edCanvas.height;

    eCtx.clearRect(0, 0, w, h);

    const tile = 10;
    for (let y = 0; y < h; y += tile) {
      for (let x = 0; x < w; x += tile) {
        eCtx.fillStyle = ((x + y) / tile) % 2 === 0 ? '#f1f5f9' : '#cbd5e1';
        eCtx.fillRect(x, y, tile, tile);
      }
    }

    if (!state.uploadedAvatarDataUrl) {
      eCtx.fillStyle = '#475569';
      eCtx.font = 'bold 12px monospace';
      eCtx.textAlign = 'center';
      eCtx.fillText('Sube una imagen para editar', w / 2, h / 2);
      return;
    }

    let img = drawWorldAvatar._uploadedCache[state.uploadedAvatarDataUrl];
    if (!img) {
      img = new Image();
      img.onload = () => renderUploadedEditorCanvas();
      img.src = state.uploadedAvatarDataUrl;
      drawWorldAvatar._uploadedCache[state.uploadedAvatarDataUrl] = img;
    }

    if (img.complete && img.naturalWidth > 0) {
      const sc = state.uploadedAvatarScale || 1;
      eCtx.save();
      eCtx.translate(w / 2, h / 2);
      eCtx.scale(sc, sc);
      const drawW = 110;
      const drawH = 120;
      eCtx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      eCtx.restore();
    }
  }

  /**
   * Aplica borrado sobre la imagen subida usando globalCompositeOperation = 'destination-out'
   * y guarda el resultado en state.uploadedAvatarDataUrl.
   */
  function eraseOnUploadedImageAt(canvas, evt) {
    if (!state.uploadedAvatarDataUrl) return;
    const coords = getCanvasCoords(canvas, evt);

    let srcImg = drawWorldAvatar._uploadedCache[state.uploadedAvatarDataUrl];
    if (!srcImg || !srcImg.complete || !srcImg.naturalWidth) return;

    const workCanvas = document.createElement('canvas');
    workCanvas.width = srcImg.naturalWidth;
    workCanvas.height = srcImg.naturalHeight;
    const wCtx = workCanvas.getContext('2d');
    wCtx.drawImage(srcImg, 0, 0);

    const sc = state.uploadedAvatarScale || 1;
    const drawW = 110 * sc;
    const drawH = 120 * sc;
    const originX = canvas.width / 2 - drawW / 2;
    const originY = canvas.height / 2 - drawH / 2;

    const normX = (coords.x - originX) / drawW;
    const normY = (coords.y - originY) / drawH;

    if (normX >= -0.2 && normX <= 1.2 && normY >= -0.2 && normY <= 1.2) {
      const imgX = normX * workCanvas.width;
      const imgY = normY * workCanvas.height;
      const radius = Math.max(8, (workCanvas.width * 0.08) / sc);

      wCtx.save();
      wCtx.globalCompositeOperation = 'destination-out';
      wCtx.beginPath();
      wCtx.arc(imgX, imgY, radius, 0, Math.PI * 2);
      wCtx.fill();
      wCtx.restore();

      const updatedDataUrl = workCanvas.toDataURL('image/png');
      state.uploadedAvatarDataUrl = updatedDataUrl;
      const updatedImg = new Image();
      updatedImg.src = updatedDataUrl;
      drawWorldAvatar._uploadedCache[updatedDataUrl] = updatedImg;
      renderUploadedEditorCanvas();
      renderLeftCardPreview();
    }
  }

  /**
   * Renderiza la tarjetita de vista previa izquierda.
   */
  function renderLeftCardPreview(timeSec = performance.now() / 1000) {
    if (!previewCanvas || !previewCtx) return;
    const w = previewCanvas.width;
    const h = previewCanvas.height;

    previewCtx.clearRect(0, 0, w, h);

    previewCtx.fillStyle = '#f8fafc';
    previewCtx.fillRect(0, 0, w, h);

    previewCtx.strokeStyle = 'rgba(15, 23, 42, 0.06)';
    previewCtx.lineWidth = 1;
    for (let x = 0; x <= w; x += 20) {
      previewCtx.beginPath();
      previewCtx.moveTo(x, 0);
      previewCtx.lineTo(x, h);
      previewCtx.stroke();
    }
    for (let y = 0; y <= h; y += 20) {
      previewCtx.beginPath();
      previewCtx.moveTo(0, y);
      previewCtx.lineTo(w, y);
      previewCtx.stroke();
    }

    const walkPhase = testWalkActive ? timeSec * 8.2 : Math.sin(timeSec * 1.8) * 0.25;
    drawWorldAvatar(previewCtx, {
      x: w / 2,
      y: h * 0.62,
      scale: 2.15,
      walkPhase,
      timeSec,
      isTalking: testTalkActive,
      avatarState: state
    });
  }

  function startAnimationLoop() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    const tick = (nowMs) => {
      const timeSec = nowMs / 1000;
      renderLeftCardPreview(timeSec);
      if (activeSection === 'handpaint') {
        renderHandpaintCanvas(timeSec);
      }
      animFrameId = requestAnimationFrame(tick);
    };
    animFrameId = requestAnimationFrame(tick);
  }

  function stopAnimationLoop() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  function getCanvasCoords(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    const clientX = evt.touches && evt.touches[0] ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches && evt.touches[0] ? evt.touches[0].clientY : evt.clientY;
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function buildModalDOM() {
    if (modalEl) return modalEl;

    modalEl = document.createElement('div');
    modalEl.id = 'bookPersonalizacionModal';
    modalEl.className =
      'fixed inset-0 z-50 bg-black/75 backdrop-blur-sm hidden items-center justify-center p-3 md:p-6 overflow-y-auto';

    modalEl.innerHTML = `
      <div class="w-full max-w-6xl bg-white text-black rounded-2xl border-2 border-black shadow-2xl overflow-hidden my-auto">
        <!-- Cabecera -->
        <div class="flex items-center justify-between px-5 py-4 bg-neutral-950 text-white border-b border-neutral-800">
          <div>
            <span class="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
              BOOK / SOCIAL SITE · LUIZABETH'S.STUDIOS
            </span>
            <h2 class="text-lg md:text-2xl font-black tracking-tight uppercase">
              Personalizarme
            </h2>
          </div>
          <button type="button" id="bpCloseBtn" class="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono uppercase tracking-wider transition">
            Cerrar ✕
          </button>
        </div>

        <!-- Cuerpo principal: Izquierda tarjetita + Derecha opciones desplegables -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 md:p-6 bg-[#f7f7f8]">
          <!-- IZQUIERDA: Tarjetita de personaje + Apodo arriba + Guardar -->
          <div class="lg:col-span-4 flex flex-col items-center bg-white border-2 border-black rounded-2xl p-4 shadow-md">
            <div class="w-full mb-3">
              <label for="bpNicknameInput" class="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                Nombre / Apodo
              </label>
              <input
                id="bpNicknameInput"
                type="text"
                maxlength="18"
                placeholder="Tu apodo..."
                class="w-full px-3 py-2 text-sm font-bold border border-black rounded-xl bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <!-- Tarjetita del personaje -->
            <div class="w-full rounded-2xl border-2 border-black bg-slate-50 overflow-hidden shadow-inner">
              <div class="px-3 py-2 bg-black text-white flex items-center justify-between text-xs font-mono">
                <span id="bpCardNickDisplay" class="font-bold truncate">Personita</span>
                <span id="bpModeBadge" class="text-[10px] px-2 py-0.5 rounded-full bg-white/15 uppercase">Silueta</span>
              </div>
              <canvas id="bpPreviewCanvas" width="280" height="250" class="w-full h-[230px] block"></canvas>
            </div>

            <!-- Controles de prueba en la vista previa y 3 caritas con código -->
            <div class="w-full mt-3 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <button type="button" id="bpToggleWalkBtn" class="flex-1 py-2 px-2.5 rounded-xl border border-black bg-black text-white text-xs font-mono uppercase hover:opacity-90 transition">
                  Caminando: ON
                </button>
                <button type="button" id="bpToggleTalkBtn" class="py-2 px-2.5 rounded-xl border border-black text-xs font-mono uppercase hover:bg-black hover:text-white transition">
                  Hablar
                </button>
                <button type="button" id="bpResetSilhouetteBtn" class="py-2 px-2.5 rounded-xl border border-neutral-300 text-xs font-mono hover:border-black transition" title="Volver a silueta en blanco">
                  Silueta
                </button>
              </div>

              <div class="p-2.5 rounded-xl border border-neutral-200 bg-neutral-50">
                <div class="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                  Caritas hechas con código (3 opciones)
                </div>
                <div id="bpCodeFacesRow" class="grid grid-cols-3 gap-1.5"></div>
              </div>
            </div>

            <!-- Botón Guardar -->
            <button
              type="button"
              id="bpSaveBtn"
              class="w-full mt-4 py-3 px-4 rounded-xl bg-black text-white font-mono text-xs md:text-sm font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-[0.99] transition shadow-lg"
            >
              Guardar personaje
            </button>
          </div>

          <!-- DERECHA: Partecitas desplegables -->
          <div class="lg:col-span-8 space-y-3">
            <!-- 1. Pintar a mano -->
            <div class="bg-white border-2 border-black rounded-2xl overflow-hidden shadow-sm">
              <button
                type="button"
                data-section="handpaint"
                class="bp-accordion-btn w-full px-4 py-3.5 flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider hover:bg-neutral-50 transition"
              >
                <span>1. Pintar a mano</span>
                <span class="text-xs font-mono text-neutral-500" id="bpAccIcon-handpaint">▼</span>
              </button>
              <div id="bpAccBody-handpaint" class="px-4 pb-4 pt-1 border-t border-neutral-200 space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div class="md:col-span-5 flex flex-col items-center">
                    <canvas
                      id="bpHandpaintCanvas"
                      width="240"
                      height="240"
                      class="w-[220px] h-[220px] rounded-xl border-2 border-black touch-none cursor-crosshair bg-white"
                    ></canvas>
                    <div class="flex gap-2 mt-2 w-full justify-center">
                      <button type="button" id="bpUndoStrokeBtn" class="px-3 py-1 text-xs font-mono border border-black rounded-lg hover:bg-neutral-100">
                        Deshacer
                      </button>
                      <button type="button" id="bpClearPaintBtn" class="px-3 py-1 text-xs font-mono border border-black rounded-lg hover:bg-neutral-100">
                        Limpiar
                      </button>
                    </div>
                  </div>

                  <div class="md:col-span-7 space-y-3">
                    <div>
                      <label class="block text-[11px] font-mono uppercase text-neutral-500 mb-1">
                        Tipo de pincel / marcador
                      </label>
                      <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs font-mono">
                        <button type="button" data-brush="normal" class="bp-brush-btn px-2.5 py-1.5 rounded-lg border border-black bg-black text-white">
                          Pincel normal
                        </button>
                        <button type="button" data-brush="rough" class="bp-brush-btn px-2.5 py-1.5 rounded-lg border border-black bg-white text-black">
                          Punta rasposa
                        </button>
                        <button type="button" data-brush="marker" class="bp-brush-btn px-2.5 py-1.5 rounded-lg border border-black bg-white text-black">
                          Marcador suave
                        </button>
                        <button type="button" data-brush="wave" class="bp-brush-btn px-2.5 py-1.5 rounded-lg border border-black bg-white text-black">
                          Trazo ondulado
                        </button>
                        <button type="button" data-brush="fade" class="bp-brush-btn col-span-2 sm:col-span-2 px-2.5 py-1.5 rounded-lg border border-black bg-white text-black">
                          Aparece y desaparece suavemente
                        </button>
                      </div>
                    </div>

                    <div>
                      <div class="flex justify-between text-[11px] font-mono uppercase text-neutral-500 mb-1">
                        <span>Grosor</span>
                        <span id="bpBrushSizeLabel">6 px</span>
                      </div>
                      <input id="bpBrushSizeRange" type="range" min="2" max="24" value="6" class="w-full accent-black" />
                    </div>

                    <div>
                      <span class="block text-[11px] font-mono uppercase text-neutral-500 mb-1.5">
                        Colores
                      </span>
                      <div id="bpColorPalette" class="flex flex-wrap gap-1.5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. Personita por ahora (Modo Modular) -->
            <div class="bg-white border-2 border-black rounded-2xl overflow-hidden shadow-sm">
              <button
                type="button"
                data-section="modular"
                class="bp-accordion-btn w-full px-4 py-3.5 flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider hover:bg-neutral-50 transition"
              >
                <span>2. Personita por ahora</span>
                <span class="text-xs font-mono text-neutral-500" id="bpAccIcon-modular">▶</span>
              </button>
              <div id="bpAccBody-modular" class="hidden px-4 pb-4 pt-3 border-t border-neutral-200 space-y-4 max-h-[500px] overflow-y-auto">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-[11px] font-mono text-neutral-600">Arma tu personita con animación de caminar:</span>
                  <button type="button" id="bpActivateModularBtn" class="px-3 py-1 rounded-lg bg-black text-white text-[11px] font-mono uppercase">
                    Usar Personita por ahora
                  </button>
                </div>

                <!-- Mujer / Hombre / Neutral -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Estilo / Género</div>
                  <div id="bpModGenderRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Cabello (Chico y Chica) -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Cabello (Chico y Chica)</div>
                  <div id="bpModHairRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Carita predefinida o Dibuja tu propia carita -->
                <div class="p-3 rounded-xl border border-neutral-200 bg-neutral-50 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-mono uppercase text-neutral-600 font-bold">Carita</span>
                    <button
                      type="button"
                      id="bpToggleCustomFaceBtn"
                      class="px-2.5 py-1 rounded-lg border border-black text-[11px] font-mono uppercase transition"
                    >
                      Usar mi carita dibujada: OFF
                    </button>
                  </div>
                  <div id="bpModFaceRow" class="flex flex-wrap gap-1.5"></div>

                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1 items-center">
                    <div class="sm:col-span-5 flex flex-col items-center">
                      <canvas
                        id="bpCustomFaceCanvas"
                        width="160"
                        height="160"
                        class="w-[132px] h-[132px] rounded-xl border-2 border-black bg-white touch-none cursor-crosshair"
                      ></canvas>
                      <div class="flex gap-1.5 mt-1.5">
                        <button type="button" id="bpUndoFaceBtn" class="px-2 py-0.5 text-[10px] font-mono border border-black rounded bg-white hover:bg-neutral-100">
                          Deshacer
                        </button>
                        <button type="button" id="bpClearFaceBtn" class="px-2 py-0.5 text-[10px] font-mono border border-black rounded bg-white hover:bg-neutral-100">
                          Borrar carita
                        </button>
                      </div>
                    </div>
                    <div class="sm:col-span-7 space-y-2">
                      <div class="text-[11px] font-mono text-neutral-600">
                        Dibuja aquí tus propios ojos, boca, cejas o expresión y se aplicará directo a tu personita.
                      </div>
                      <div>
                        <span class="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Color del trazo de carita</span>
                        <div id="bpFaceColorPalette" class="flex flex-wrap gap-1"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Color de camisa / vestiditos -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Color de camisa</div>
                  <div id="bpModShirtRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Pantalón y Varias Faldas -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Pantalón o Faldas</div>
                  <div id="bpModBottomRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Vestiditos -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Vestidos</div>
                  <div id="bpModDressRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Zapatos -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Zapatos</div>
                  <div id="bpModShoesRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Accesorios: Aretes, Corrar, Gorra, Pin, Lentes -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Accesorios (Aretes, Corrar, Gorra, Pin, Lentes)</div>
                  <div id="bpModAccRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Android LED tipo Detroit: Become Human (Azul, Rojo o Verde) -->
                <div class="p-3 rounded-xl border border-sky-200 bg-sky-50/60 space-y-1.5">
                  <div class="text-[11px] font-mono uppercase text-slate-800 font-bold">
                    Android LED (puntito a un lado de la sien · Azul / Rojo / Verde)
                  </div>
                  <div id="bpModAndroidRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Cositas de la mano -->
                <div>
                  <div class="text-[11px] font-mono uppercase text-neutral-500 mb-1">Cositas de la mano</div>
                  <div id="bpModHandRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Variedad de color de piel + selector libre -->
                <div>
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-[11px] font-mono uppercase text-neutral-500">Color de piel (elige tono o color libre)</span>
                    <label class="inline-flex items-center gap-1.5 text-[11px] font-mono cursor-pointer">
                      <input id="bpCustomSkinColorInput" type="color" value="${state.modular.customSkinColor || '#fde68a'}" class="w-6 h-5 rounded border border-black cursor-pointer" />
                      <span>Color libre</span>
                    </label>
                  </div>
                  <div id="bpModSkinRow" class="flex flex-wrap gap-1.5"></div>
                </div>

                <!-- Dibuja algo más -->
                <div class="pt-1">
                  <button
                    type="button"
                    id="bpModDrawMoreBtn"
                    class="w-full py-2 px-3 rounded-xl border-2 border-black bg-amber-50 hover:bg-amber-100 text-xs font-mono font-bold uppercase transition"
                  >
                    Dibuja algo más (superponer pintura a mano) ✎
                  </button>
                </div>
              </div>
            </div>

            <!-- 3. Ya tengo mi personita -->
            <div class="bg-white border-2 border-black rounded-2xl overflow-hidden shadow-sm">
              <button
                type="button"
                data-section="uploadedAvatar"
                class="bp-accordion-btn w-full px-4 py-3.5 flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider hover:bg-neutral-50 transition"
              >
                <span>3. Ya tengo mi personita</span>
                <span class="text-xs font-mono text-neutral-500" id="bpAccIcon-uploadedAvatar">▶</span>
              </button>
              <div id="bpAccBody-uploadedAvatar" class="hidden px-4 pb-4 pt-3 border-t border-neutral-200 space-y-3">
                <p class="text-xs font-mono text-neutral-600">
                  Sube una imagen de tu propia personita, ajusta su escala y usa el borrador para limpiar partes.
                </p>
                <div class="flex flex-wrap items-center gap-2.5">
                  <label class="px-4 py-2 rounded-xl bg-black text-white text-xs font-mono uppercase cursor-pointer hover:bg-neutral-800 transition">
                    Subir imagen de personita
                    <input id="bpUploadedAvatarInput" type="file" accept="image/*" class="hidden" />
                  </label>
                  <button
                    type="button"
                    id="bpToggleEraserBtn"
                    class="px-3.5 py-2 rounded-xl border border-black text-xs font-mono uppercase transition"
                  >
                    Borrador: OFF
                  </button>
                  <span id="bpUploadedAvatarName" class="text-xs font-mono text-neutral-600 truncate">
                    ${state.uploadedAvatarName || 'Ningún archivo seleccionado'}
                  </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
                  <div class="sm:col-span-5 flex flex-col items-center">
                    <canvas
                      id="bpUploadedEditorCanvas"
                      width="150"
                      height="150"
                      class="w-[140px] h-[140px] rounded-xl border-2 border-black touch-none cursor-crosshair"
                    ></canvas>
                  </div>
                  <div class="sm:col-span-7 space-y-2">
                    <div class="flex justify-between text-[11px] font-mono uppercase text-neutral-600">
                      <span>Escala de imagen</span>
                      <span id="bpUploadedScaleLabel">${(state.uploadedAvatarScale || 1).toFixed(2)}x</span>
                    </div>
                    <input
                      id="bpUploadedScaleRange"
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.05"
                      value="${state.uploadedAvatarScale || 1}"
                      class="w-full accent-black"
                    />
                    <p class="text-[11px] font-mono text-neutral-500">
                      Con el borrador activo, arrastra sobre el cuadro para borrar áreas de tu imagen.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SECCIÓN INFERIOR: Sé único (Fruta personajes) -->
        <div class="px-5 md:px-6 py-5 bg-white border-t-2 border-black">
          <div class="flex items-center justify-between mb-3">
            <div>
              <span class="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">
                PERSONAJES YA LISTOS · FRUTA PERSONAJES
              </span>
              <h3 class="text-xl md:text-2xl font-black uppercase tracking-tight">
                Sé único
              </h3>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <button
              type="button"
              data-preset="moritaBlueberry"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-sky-50/70 hover:bg-sky-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-moritaBlueberry" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Morita Blueberry</span>
              <span class="text-[10px] font-mono text-neutral-600">Tierna · Camina</span>
            </button>

            <button
              type="button"
              data-preset="manzanita"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-red-50/70 hover:bg-red-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-manzanita" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Manzanita</span>
              <span class="text-[10px] font-mono text-neutral-600">Carismática · Limpia</span>
            </button>

            <button
              type="button"
              data-preset="tomato"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-rose-50/70 hover:bg-rose-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-tomato" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Tomato</span>
              <span class="text-[10px] font-mono text-neutral-600">Enojón · Piernitas</span>
            </button>

            <button
              type="button"
              data-preset="uvita"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-purple-50/70 hover:bg-purple-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-uvita" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Uvita</span>
              <span class="text-[10px] font-mono text-neutral-600">Muy tierna · Limpia</span>
            </button>

            <button
              type="button"
              data-preset="perejil"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-emerald-50/70 hover:bg-emerald-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-perejil" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Perejil</span>
              <span class="text-[10px] font-mono text-neutral-600">Confundido · Hoja</span>
            </button>

            <button
              type="button"
              data-preset="cereza"
              class="bp-preset-btn text-left p-3 rounded-2xl border-2 border-black bg-pink-50/70 hover:bg-pink-100 transition flex flex-col items-center"
            >
              <canvas id="bpCard-cereza" width="110" height="100" class="w-[100px] h-[90px]"></canvas>
              <span class="mt-1 text-xs font-bold uppercase tracking-wide text-center">Cereza</span>
              <span class="text-[10px] font-mono text-neutral-600">Feliz · Limpia</span>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modalEl);
    bindModalEvents();
    return modalEl;
  }

  function setActiveSection(sectionKey) {
    activeSection = sectionKey;
    const keys = ['handpaint', 'modular', 'uploadedAvatar'];
    keys.forEach((k) => {
      const body = modalEl.querySelector(`#bpAccBody-${k}`);
      const icon = modalEl.querySelector(`#bpAccIcon-${k}`);
      const isOpen = k === sectionKey;
      if (body) body.classList.toggle('hidden', !isOpen);
      if (icon) icon.textContent = isOpen ? '▼' : '▶';
    });
    if (sectionKey === 'modular') {
      renderModularControls();
      renderCustomFaceCanvas();
    } else if (sectionKey === 'uploadedAvatar') {
      renderUploadedEditorCanvas();
    }
  }

  function syncModeBadge() {
    if (!modalEl) return;
    const badge = modalEl.querySelector('#bpModeBadge');
    const nickDisplay = modalEl.querySelector('#bpCardNickDisplay');
    const nickInput = modalEl.querySelector('#bpNicknameInput');

    if (nickInput && document.activeElement !== nickInput) {
      nickInput.value = state.nickname || 'Personita';
    }
    if (nickDisplay) {
      nickDisplay.textContent = (state.nickname || 'Personita').trim() || 'Personita';
    }

    const modeLabels = {
      silhouette: 'Silueta',
      handpaint: 'Pintado',
      modular: 'Personita por ahora',
      uploadedAvatar: 'Mi personita',
      moritaBlueberry: 'Morita',
      manzanita: 'Manzanita',
      tomato: 'Tomato',
      uvita: 'Uvita',
      perejil: 'Perejil',
      cereza: 'Cereza'
    };
    if (badge) {
      badge.textContent = modeLabels[state.mode] || 'Personita';
    }
  }

  function renderCodeFacesButtons() {
    if (!modalEl) return;
    const row = modalEl.querySelector('#bpCodeFacesRow');
    if (!row) return;
    row.innerHTML = '';

    CODE_FACES.forEach((face, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = !state.modular.useCustomFace && state.faceIndex === idx;
      btn.className = `p-1.5 rounded-lg border flex flex-col items-center transition ${
        active ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black'
      }`;

      const miniCanvas = document.createElement('canvas');
      miniCanvas.width = 48;
      miniCanvas.height = 28;
      miniCanvas.className = 'w-12 h-7';
      const mCtx = miniCanvas.getContext('2d');
      if (!active) {
        face.draw(mCtx, 24, 14, 0.9, false, 0);
      } else {
        mCtx.strokeStyle = '#ffffff';
        mCtx.fillStyle = '#ffffff';
        mCtx.lineWidth = 2.2;
        mCtx.lineCap = 'round';
        if (face.id === 'tierna') {
          mCtx.beginPath();
          mCtx.arc(16, 12, 2.8, 0, Math.PI * 2);
          mCtx.arc(32, 12, 2.8, 0, Math.PI * 2);
          mCtx.fill();
          mCtx.beginPath();
          mCtx.arc(24, 16, 4, 0.15 * Math.PI, 0.85 * Math.PI);
          mCtx.stroke();
        } else if (face.id === 'chill') {
          mCtx.beginPath();
          mCtx.moveTo(13, 12);
          mCtx.lineTo(19, 12);
          mCtx.moveTo(29, 12);
          mCtx.lineTo(35, 12);
          mCtx.moveTo(20, 19);
          mCtx.lineTo(28, 19);
          mCtx.stroke();
        } else {
          mCtx.beginPath();
          mCtx.arc(16, 13, 3.5, Math.PI * 1.1, Math.PI * 1.9);
          mCtx.stroke();
          mCtx.beginPath();
          mCtx.arc(32, 13, 3.5, Math.PI * 1.1, Math.PI * 1.9);
          mCtx.stroke();
          mCtx.beginPath();
          mCtx.arc(24, 16, 4.5, 0, Math.PI);
          mCtx.fill();
        }
      }

      const cap = document.createElement('span');
      cap.className = 'text-[9px] font-mono mt-0.5';
      cap.textContent = `#${idx + 1}`;

      btn.appendChild(miniCanvas);
      btn.appendChild(cap);
      btn.addEventListener('click', () => {
        state.faceIndex = idx;
        state.modular.faceIndex = idx;
        state.modular.useCustomFace = false;
        renderCodeFacesButtons();
        renderModularControls();
        renderLeftCardPreview();
      });
      row.appendChild(btn);
    });
  }

  function renderOptionButtonGroup(containerId, items, isSelectedFn, onSelectFn) {
    const container = modalEl.querySelector(`#${containerId}`);
    if (!container) return;
    container.innerHTML = '';

    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = isSelectedFn(item, idx);
      btn.className = `px-2.5 py-1 rounded-lg border text-[11px] font-mono transition ${
        active ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black'
      }`;

      if (item.color) {
        const dot = document.createElement('span');
        dot.className = 'inline-block w-2.5 h-2.5 rounded-full mr-1.5 border border-black/30 align-middle';
        dot.style.backgroundColor = item.color;
        btn.appendChild(dot);
      }

      const txt = document.createElement('span');
      txt.className = 'align-middle';
      txt.textContent = item.label;
      btn.appendChild(txt);

      btn.addEventListener('click', () => {
        state.mode = 'modular';
        testWalkActive = true;
        const walkBtn = modalEl.querySelector('#bpToggleWalkBtn');
        if (walkBtn) {
          walkBtn.classList.add('bg-black', 'text-white');
          walkBtn.textContent = 'Caminando: ON';
        }
        syncModeBadge();
        onSelectFn(item, idx);
        renderModularControls();
        renderCustomFaceCanvas();
        renderLeftCardPreview();
      });
      container.appendChild(btn);
    });
  }

  function renderFaceColorPalette() {
    if (!modalEl) return;
    const pal = modalEl.querySelector('#bpFaceColorPalette');
    if (!pal) return;
    pal.innerHTML = '';

    COLOR_PALETTE.forEach((hex) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      const selected = (state.customFaceColor || '#0a0a0a').toLowerCase() === hex.toLowerCase();
      sw.className = `w-5 h-5 rounded-full border transition ${
        selected ? 'ring-2 ring-black ring-offset-1 border-black scale-110' : 'border-neutral-300'
      }`;
      sw.style.backgroundColor = hex;
      sw.addEventListener('click', () => {
        state.customFaceColor = hex;
        renderFaceColorPalette();
      });
      pal.appendChild(sw);
    });
  }

  function renderModularControls() {
    if (!modalEl) return;
    const mod = state.modular;

    const customFaceBtn = modalEl.querySelector('#bpToggleCustomFaceBtn');
    if (customFaceBtn) {
      customFaceBtn.textContent = `Usar mi carita dibujada: ${mod.useCustomFace ? 'ON' : 'OFF'}`;
      customFaceBtn.classList.toggle('bg-black', Boolean(mod.useCustomFace));
      customFaceBtn.classList.toggle('text-white', Boolean(mod.useCustomFace));
    }

    renderOptionButtonGroup(
      'bpModGenderRow',
      MODULAR_OPTIONS.genderStyles,
      (item) => mod.gender === item.id,
      (item) => {
        mod.gender = item.id;
        if (item.id === 'male') {
          mod.hair = 0;
        } else if (item.id === 'female') {
          mod.hair = 4;
        }
      }
    );

    renderOptionButtonGroup(
      'bpModHairRow',
      MODULAR_OPTIONS.hairStyles,
      (_, idx) => mod.hair === idx,
      (_, idx) => { mod.hair = idx; }
    );

    renderOptionButtonGroup(
      'bpModFaceRow',
      CODE_FACES,
      (_, idx) => !mod.useCustomFace && mod.faceIndex === idx,
      (_, idx) => {
        mod.useCustomFace = false;
        mod.faceIndex = idx;
        state.faceIndex = idx;
        renderCodeFacesButtons();
      }
    );

    renderOptionButtonGroup(
      'bpModShirtRow',
      MODULAR_OPTIONS.shirts,
      (_, idx) => mod.shirt === idx,
      (_, idx) => { mod.shirt = idx; }
    );

    renderOptionButtonGroup(
      'bpModBottomRow',
      MODULAR_OPTIONS.bottoms,
      (_, idx) => mod.bottom === idx,
      (_, idx) => {
        mod.bottom = idx;
        if (MODULAR_OPTIONS.bottoms[idx] && MODULAR_OPTIONS.bottoms[idx].type === 'skirt') {
          mod.dress = 0;
        }
      }
    );

    renderOptionButtonGroup(
      'bpModDressRow',
      MODULAR_OPTIONS.dresses,
      (_, idx) => mod.dress === idx,
      (_, idx) => { mod.dress = idx; }
    );

    renderOptionButtonGroup(
      'bpModShoesRow',
      MODULAR_OPTIONS.shoes,
      (_, idx) => mod.shoes === idx,
      (_, idx) => { mod.shoes = idx; }
    );

    renderOptionButtonGroup(
      'bpModAccRow',
      MODULAR_OPTIONS.accessories,
      (item) => Array.isArray(mod.accessories) && mod.accessories.includes(item.id),
      (item) => {
        if (!Array.isArray(mod.accessories)) mod.accessories = [];
        const pos = mod.accessories.indexOf(item.id);
        if (pos >= 0) mod.accessories.splice(pos, 1);
        else mod.accessories.push(item.id);
      }
    );

    renderOptionButtonGroup(
      'bpModAndroidRow',
      MODULAR_OPTIONS.androidLedColors,
      (item) => (mod.androidLed || 'none') === item.id,
      (item) => { mod.androidLed = item.id; }
    );

    renderOptionButtonGroup(
      'bpModHandRow',
      MODULAR_OPTIONS.handItems,
      (_, idx) => mod.handItem === idx,
      (_, idx) => { mod.handItem = idx; }
    );

    renderOptionButtonGroup(
      'bpModSkinRow',
      MODULAR_OPTIONS.skinPresets,
      (_, idx) => !mod.useCustomSkin && mod.skin === idx,
      (item, idx) => {
        mod.useCustomSkin = false;
        mod.skin = idx;
        mod.customSkinColor = item.color;
        const colorInp = modalEl.querySelector('#bpCustomSkinColorInput');
        if (colorInp) colorInp.value = item.color;
      }
    );

    renderFaceColorPalette();
  }

  function renderPaletteButtons() {
    if (!modalEl) return;
    const pal = modalEl.querySelector('#bpColorPalette');
    if (!pal) return;
    pal.innerHTML = '';

    COLOR_PALETTE.forEach((hex) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      const selected = state.brushColor.toLowerCase() === hex.toLowerCase();
      sw.className = `w-6 h-6 rounded-full border transition ${
        selected ? 'ring-2 ring-black ring-offset-2 border-black scale-110' : 'border-neutral-300 hover:scale-105'
      }`;
      sw.style.backgroundColor = hex;
      sw.title = hex;
      sw.addEventListener('click', () => {
        state.brushColor = hex;
        renderPaletteButtons();
      });
      pal.appendChild(sw);
    });
  }

  function renderFruitCardsPreview() {
    if (!modalEl) return;
    const presets = ['moritaBlueberry', 'manzanita', 'tomato', 'uvita', 'perejil', 'cereza'];
    presets.forEach((key) => {
      const c = modalEl.querySelector(`#bpCard-${key}`);
      if (!c) return;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      drawWorldAvatar(ctx, {
        x: c.width / 2,
        y: c.height * 0.56,
        scale: 1.25,
        walkPhase: 0.45,
        timeSec: 0,
        isTalking: false,
        avatarState: { ...state, mode: key }
      });
    });
  }

  function bindModalEvents() {
    previewCanvas = modalEl.querySelector('#bpPreviewCanvas');
    previewCtx = previewCanvas.getContext('2d');
    drawCanvas = modalEl.querySelector('#bpHandpaintCanvas');
    drawCtx = drawCanvas.getContext('2d');
    faceDrawCanvas = modalEl.querySelector('#bpCustomFaceCanvas');
    faceDrawCtx = faceDrawCanvas.getContext('2d');

    modalEl.querySelector('#bpCloseBtn').addEventListener('click', close);
    modalEl.querySelector('#bpSaveBtn').addEventListener('click', savePersonalizacion);
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) close();
    });

    const nickInput = modalEl.querySelector('#bpNicknameInput');
    nickInput.addEventListener('input', (e) => {
      state.nickname = e.target.value;
      syncModeBadge();
    });

    const walkBtn = modalEl.querySelector('#bpToggleWalkBtn');
    walkBtn.addEventListener('click', () => {
      testWalkActive = !testWalkActive;
      walkBtn.classList.toggle('bg-black', testWalkActive);
      walkBtn.classList.toggle('text-white', testWalkActive);
      walkBtn.textContent = testWalkActive ? 'Caminando: ON' : 'Caminando: OFF';
    });

    const talkBtn = modalEl.querySelector('#bpToggleTalkBtn');
    talkBtn.addEventListener('click', () => {
      testTalkActive = !testTalkActive;
      talkBtn.classList.toggle('bg-black', testTalkActive);
      talkBtn.classList.toggle('text-white', testTalkActive);
    });

    modalEl.querySelector('#bpResetSilhouetteBtn').addEventListener('click', () => {
      state.mode = 'silhouette';
      syncModeBadge();
      renderLeftCardPreview();
    });

    modalEl.querySelectorAll('.bp-accordion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.getAttribute('data-section');
        setActiveSection(sec);
      });
    });

    const actModBtn = modalEl.querySelector('#bpActivateModularBtn');
    if (actModBtn) {
      actModBtn.addEventListener('click', () => {
        state.mode = 'modular';
        testWalkActive = true;
        walkBtn.classList.add('bg-black', 'text-white');
        walkBtn.textContent = 'Caminando: ON';
        syncModeBadge();
        renderLeftCardPreview();
      });
    }

    // Color de piel libre con input color
    const customSkinInp = modalEl.querySelector('#bpCustomSkinColorInput');
    if (customSkinInp) {
      customSkinInp.addEventListener('input', (e) => {
        state.mode = 'modular';
        state.modular.useCustomSkin = true;
        state.modular.customSkinColor = e.target.value;
        syncModeBadge();
        renderModularControls();
        renderCustomFaceCanvas();
        renderLeftCardPreview();
      });
    }

    // Toggle de usar carita dibujada
    const toggleCustomFaceBtn = modalEl.querySelector('#bpToggleCustomFaceBtn');
    if (toggleCustomFaceBtn) {
      toggleCustomFaceBtn.addEventListener('click', () => {
        state.mode = 'modular';
        state.modular.useCustomFace = !state.modular.useCustomFace;
        syncModeBadge();
        renderModularControls();
        renderCodeFacesButtons();
        renderLeftCardPreview();
      });
    }

    // Lienzo de dibujar carita personalizada
    const startFaceDraw = (e) => {
      e.preventDefault();
      isDrawingCustomFace = true;
      state.mode = 'modular';
      state.modular.useCustomFace = true;
      syncModeBadge();
      const pt = getCanvasCoords(faceDrawCanvas, e);
      currentFaceStroke = {
        color: state.customFaceColor || '#0a0a0a',
        size: state.customFaceSize || 4,
        points: [pt]
      };
      renderModularControls();
      renderCodeFacesButtons();
      renderCustomFaceCanvas();
      renderLeftCardPreview();
    };

    const moveFaceDraw = (e) => {
      if (!isDrawingCustomFace || !currentFaceStroke) return;
      e.preventDefault();
      const pt = getCanvasCoords(faceDrawCanvas, e);
      currentFaceStroke.points.push(pt);
      renderCustomFaceCanvas();
      renderLeftCardPreview();
    };

    const endFaceDraw = () => {
      if (!isDrawingCustomFace) return;
      isDrawingCustomFace = false;
      if (currentFaceStroke && currentFaceStroke.points.length > 0) {
        state.customFaceStrokes.push(currentFaceStroke);
      }
      currentFaceStroke = null;
      renderCustomFaceCanvas();
      renderLeftCardPreview();
    };

    faceDrawCanvas.addEventListener('mousedown', startFaceDraw);
    window.addEventListener('mousemove', moveFaceDraw);
    window.addEventListener('mouseup', endFaceDraw);
    faceDrawCanvas.addEventListener('touchstart', startFaceDraw, { passive: false });
    faceDrawCanvas.addEventListener('touchmove', moveFaceDraw, { passive: false });
    window.addEventListener('touchend', endFaceDraw);

    modalEl.querySelector('#bpUndoFaceBtn').addEventListener('click', () => {
      state.customFaceStrokes.pop();
      renderCustomFaceCanvas();
      renderLeftCardPreview();
    });

    modalEl.querySelector('#bpClearFaceBtn').addEventListener('click', () => {
      state.customFaceStrokes = [];
      state.modular.useCustomFace = false;
      renderModularControls();
      renderCodeFacesButtons();
      renderCustomFaceCanvas();
      renderLeftCardPreview();
    });

    const drawMoreBtn = modalEl.querySelector('#bpModDrawMoreBtn');
    if (drawMoreBtn) {
      drawMoreBtn.addEventListener('click', () => {
        state.mode = 'modular';
        syncModeBadge();
        setActiveSection('handpaint');
        renderHandpaintCanvas();
        renderLeftCardPreview();
      });
    }

    modalEl.querySelectorAll('.bp-brush-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bType = btn.getAttribute('data-brush');
        state.brushType = bType;
        modalEl.querySelectorAll('.bp-brush-btn').forEach((other) => {
          const isSel = other.getAttribute('data-brush') === bType;
          other.classList.toggle('bg-black', isSel);
          other.classList.toggle('text-white', isSel);
          other.classList.toggle('bg-white', !isSel);
          other.classList.toggle('text-black', !isSel);
        });
      });
    });

    const sizeRange = modalEl.querySelector('#bpBrushSizeRange');
    const sizeLabel = modalEl.querySelector('#bpBrushSizeLabel');
    sizeRange.addEventListener('input', (e) => {
      state.brushSize = Number(e.target.value) || 6;
      sizeLabel.textContent = `${state.brushSize} px`;
    });

    const startDraw = (e) => {
      e.preventDefault();
      isDrawingHandpaint = true;
      if (state.mode !== 'modular') {
        state.mode = 'handpaint';
        syncModeBadge();
      }
      const pt = getCanvasCoords(drawCanvas, e);
      currentStroke = {
        brushType: state.brushType,
        color: state.brushColor,
        size: state.brushSize,
        seed: Math.random() * Math.PI * 2,
        points: [pt]
      };
      renderHandpaintCanvas();
      renderLeftCardPreview();
    };

    const moveDraw = (e) => {
      if (!isDrawingHandpaint || !currentStroke) return;
      e.preventDefault();
      const pt = getCanvasCoords(drawCanvas, e);
      currentStroke.points.push(pt);
      renderHandpaintCanvas();
      renderLeftCardPreview();
    };

    const endDraw = () => {
      if (!isDrawingHandpaint) return;
      isDrawingHandpaint = false;
      if (currentStroke && currentStroke.points.length > 0) {
        state.handpaintStrokes.push(currentStroke);
      }
      currentStroke = null;
      renderHandpaintCanvas();
      renderLeftCardPreview();
    };

    drawCanvas.addEventListener('mousedown', startDraw);
    window.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    drawCanvas.addEventListener('touchstart', startDraw, { passive: false });
    drawCanvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);

    modalEl.querySelector('#bpUndoStrokeBtn').addEventListener('click', () => {
      state.handpaintStrokes.pop();
      renderHandpaintCanvas();
      renderLeftCardPreview();
    });

    modalEl.querySelector('#bpClearPaintBtn').addEventListener('click', () => {
      state.handpaintStrokes = [];
      state.handpaintDataUrl = null;
      if (state.mode === 'handpaint') state.mode = 'silhouette';
      syncModeBadge();
      renderHandpaintCanvas();
      renderLeftCardPreview();
    });

    const avatarInput = modalEl.querySelector('#bpUploadedAvatarInput');
    const avatarNameSpan = modalEl.querySelector('#bpUploadedAvatarName');
    const scaleRange = modalEl.querySelector('#bpUploadedScaleRange');
    const scaleLabel = modalEl.querySelector('#bpUploadedScaleLabel');
    const eraserBtn = modalEl.querySelector('#bpToggleEraserBtn');
    const editorCanvas = modalEl.querySelector('#bpUploadedEditorCanvas');

    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.uploadedAvatarDataUrl = reader.result;
        state.uploadedAvatarName = file.name;
        state.mode = 'uploadedAvatar';
        avatarNameSpan.textContent = file.name;
        const img = new Image();
        img.onload = () => {
          drawWorldAvatar._uploadedCache[reader.result] = img;
          renderUploadedEditorCanvas();
          renderLeftCardPreview();
        };
        img.src = reader.result;
        syncModeBadge();
      };
      reader.readAsDataURL(file);
    });

    scaleRange.addEventListener('input', (e) => {
      const val = Math.min(2, Math.max(0.5, Number(e.target.value) || 1));
      state.uploadedAvatarScale = val;
      if (scaleLabel) scaleLabel.textContent = `${val.toFixed(2)}x`;
      if (state.uploadedAvatarDataUrl && state.mode !== 'uploadedAvatar') {
        state.mode = 'uploadedAvatar';
        syncModeBadge();
      }
      renderUploadedEditorCanvas();
      renderLeftCardPreview();
    });

    eraserBtn.addEventListener('click', () => {
      eraserActive = !eraserActive;
      eraserBtn.textContent = eraserActive ? 'Borrador: ON' : 'Borrador: OFF';
      eraserBtn.classList.toggle('bg-red-600', eraserActive);
      eraserBtn.classList.toggle('text-white', eraserActive);
    });

    const startErase = (e) => {
      if (!eraserActive || !state.uploadedAvatarDataUrl) return;
      e.preventDefault();
      isErasingUploaded = true;
      state.mode = 'uploadedAvatar';
      syncModeBadge();
      eraseOnUploadedImageAt(editorCanvas, e);
    };

    const moveErase = (e) => {
      if (!isErasingUploaded || !eraserActive) return;
      e.preventDefault();
      eraseOnUploadedImageAt(editorCanvas, e);
    };

    const endErase = () => {
      isErasingUploaded = false;
    };

    editorCanvas.addEventListener('mousedown', startErase);
    window.addEventListener('mousemove', moveErase);
    window.addEventListener('mouseup', endErase);
    editorCanvas.addEventListener('touchstart', startErase, { passive: false });
    editorCanvas.addEventListener('touchmove', moveErase, { passive: false });
    window.addEventListener('touchend', endErase);

    modalEl.querySelectorAll('.bp-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetMode = btn.getAttribute('data-preset');
        if (presetMode) {
          state.mode = presetMode;
          syncModeBadge();
          renderLeftCardPreview();
        }
      });
    });

    modalEl.querySelector('#bpSaveBtn').addEventListener('click', () => {
      state.nickname = (nickInput.value || 'Personita').trim() || 'Personita';
      savePersonalizacion();
    });

    renderCodeFacesButtons();
    renderModularControls();
    renderCustomFaceCanvas();
    renderPaletteButtons();
    renderFruitCardsPreview();
    renderUploadedEditorCanvas();
  }

  function open(options = {}) {
    if (options && typeof options.onSave === 'function') {
      onSaveCallback = options.onSave;
    }
    if (options && typeof options.nickname === 'string' && options.nickname.trim()) {
      state.nickname = options.nickname.trim();
    }
    if (options && options.avatarState) {
      state = sanitizeState({ ...state, ...options.avatarState });
    }
    buildModalDOM();
    syncModeBadge();
    renderCodeFacesButtons();
    renderModularControls();
    renderCustomFaceCanvas();
    renderPaletteButtons();
    renderFruitCardsPreview();
    renderUploadedEditorCanvas();
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    startAnimationLoop();
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    stopAnimationLoop();
  }

  function getCharacterState() {
    return sanitizeState(state);
  }

  function setNickname(newNick) {
    if (typeof newNick === 'string' && newNick.trim()) {
      state.nickname = newNick.trim();
      persistState();
      if (modalEl) syncModeBadge();
    }
  }

  function openPersonalizacion(playerRef, onSave) {
    onSaveCallback = onSave || null;

    if (playerRef && playerRef.avatarState) {
      state = sanitizeState({ ...state, ...playerRef.avatarState });
    }

    const modal = buildModalDOM();
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    syncModeBadge();
    renderCodeFacesButtons();
    renderModularControls();
    renderCustomFaceCanvas();
    renderPaletteButtons();
    renderFruitCardsPreview();
    renderUploadedEditorCanvas();
    renderHandpaintCanvas();
    renderLeftCardPreview();
    setActiveSection(activeSection);
    startAnimationLoop();
  }

  function closePersonalizacion() {
    stopAnimationLoop();
    if (modalEl) {
      modalEl.classList.add('hidden');
      modalEl.classList.remove('flex');
    }
  }

  function savePersonalizacion() {
    persistState();
    const exportedState = getCharacterState();
    if (typeof onSaveCallback === 'function') {
      onSaveCallback(exportedState);
    }
    closePersonalizacion();
  }

  global.BookPersonalizacion = {
    open,
    close,
    getCharacterState,
    setNickname,
    drawWorldAvatar,
    removeWhiteBackgroundFloodFill
  };

  global.BOOK_PERSONALIZACION = {
    open: openPersonalizacion,
    close: closePersonalizacion,
    save: savePersonalizacion,
    getState: getCharacterState
  };

  global.initPersonalizacionUI = function (playerRef) {
    openPersonalizacion(playerRef);
  };

  global.drawWorldAvatar = drawWorldAvatar;
  global.BOOK_CODE_FACES = CODE_FACES;
  global.BOOK_COLOR_PALETTE = COLOR_PALETTE;
})(typeof window !== 'undefined' ? window : this);