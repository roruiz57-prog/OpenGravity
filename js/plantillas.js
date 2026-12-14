// Plantillas de diagramas. Cada plantilla es un diagrama completo en el mismo
// formato que se guarda en los archivos .json de la app.
window.PLANTILLAS = {
  arnes: {
    version: 1,
    name: 'Arnés del agente',
    bg: { c1: '#1d4f96', c2: '#0a2350', stars: true },
    nodes: [
      { id: 'g-arnes', type: 'group', x: 80, y: 100, w: 1160, h: 640, title: 'ARNÉS', subtitle: '', color: '#ffb454', titleSize: 30, subSize: 16, glow: true },
      { id: 'agente', type: 'text', x: 490, y: 20, w: 340, h: 60, title: 'AGENTE', subtitle: '', color: '#ffffff', titleSize: 40, subSize: 16, glow: true },
      { id: 'contexto', type: 'text', x: 420, y: 130, w: 480, h: 90, title: 'CONTEXTO', subtitle: 'prompts · memoria · skills · conversación', color: '#7fe3ff', titleSize: 34, subSize: 16, glow: true },
      { id: 'modelo', type: 'box', x: 540, y: 340, w: 240, h: 130, title: 'MODELO', subtitle: 'razona → decide', color: '#e6f7ff', fill: '#1f78c8', titleSize: 42, subSize: 17, glow: true },
      { id: 'control', type: 'text', x: 120, y: 310, w: 320, h: 110, title: 'CONTROL', subtitle: 'compactación, orquestación,\nbucles Ralph', color: '#ff6b9a', titleSize: 34, subSize: 16, glow: true },
      { id: 'accion', type: 'text', x: 930, y: 250, w: 280, h: 110, title: 'ACCIÓN', subtitle: 'llama a bash,\nherramientas, MCP', color: '#7fe3ff', titleSize: 34, subSize: 16, glow: true },
      { id: 'persistir', type: 'text', x: 380, y: 610, w: 340, h: 90, title: 'PERSISTIR', subtitle: 'archivos · git · progreso', color: '#ffffff', titleSize: 32, subSize: 16, glow: true },
      { id: 'observar', type: 'text', x: 790, y: 590, w: 430, h: 90, title: 'OBSERVAR Y VERIFICAR', subtitle: 'capturas · tests · registros', color: '#ffffff', titleSize: 30, subSize: 16, glow: true }
    ],
    edges: [
      { id: 'e1', from: 'contexto', to: 'modelo', label: '', dashed: false, arrow: 'end', color: '#ffffff' },
      { id: 'e2', from: 'control', to: 'modelo', label: '', dashed: false, arrow: 'end', color: '#ff6b9a' },
      { id: 'e3', from: 'modelo', to: 'accion', label: '', dashed: false, arrow: 'end', color: '#ffffff' },
      { id: 'e4', from: 'accion', to: 'modelo', label: 'resultados al contexto', dashed: true, arrow: 'end', color: '#ffffff' },
      { id: 'e5', from: 'modelo', to: 'persistir', label: 'escribe', dashed: false, arrow: 'end', color: '#ffffff' },
      { id: 'e6', from: 'persistir', to: 'modelo', label: 'lee', dashed: true, arrow: 'end', color: '#ffffff' },
      { id: 'e7', from: 'modelo', to: 'observar', label: '', dashed: false, arrow: 'end', color: '#ffffff' },
      { id: 'e8', from: 'observar', to: 'modelo', label: '', dashed: true, arrow: 'end', color: '#ffffff' }
    ]
  },

  organigrama: {
    version: 1,
    name: 'Organigrama',
    bg: { c1: '#1d4f96', c2: '#0a2350', stars: true },
    nodes: [
      { id: 'direccion', type: 'box', shape: 'round', x: 440, y: 0, w: 240, h: 90, title: 'DIRECCIÓN', subtitle: 'nombre', color: '#ffb454', fill: '#7a4a12', titleSize: 26, subSize: 15, glow: true },
      { id: 'area1', type: 'box', shape: 'round', x: 80, y: 220, w: 240, h: 90, title: 'ÁREA 1', subtitle: 'responsable', color: '#e6f7ff', fill: '#1f78c8', titleSize: 24, subSize: 15, glow: true },
      { id: 'area2', type: 'box', shape: 'round', x: 440, y: 220, w: 240, h: 90, title: 'ÁREA 2', subtitle: 'responsable', color: '#e6f7ff', fill: '#1f78c8', titleSize: 24, subSize: 15, glow: true },
      { id: 'area3', type: 'box', shape: 'round', x: 800, y: 220, w: 240, h: 90, title: 'ÁREA 3', subtitle: 'responsable', color: '#e6f7ff', fill: '#1f78c8', titleSize: 24, subSize: 15, glow: true },
      { id: 'equipo1', type: 'box', shape: 'round', x: 80, y: 420, w: 240, h: 80, title: 'Equipo', subtitle: 'integrantes', color: '#7fe3ff', fill: '#16335f', titleSize: 22, subSize: 15, glow: false },
      { id: 'equipo2', type: 'box', shape: 'round', x: 440, y: 420, w: 240, h: 80, title: 'Equipo', subtitle: 'integrantes', color: '#7fe3ff', fill: '#16335f', titleSize: 22, subSize: 15, glow: false },
      { id: 'equipo3', type: 'box', shape: 'round', x: 800, y: 420, w: 240, h: 80, title: 'Equipo', subtitle: 'integrantes', color: '#7fe3ff', fill: '#16335f', titleSize: 22, subSize: 15, glow: false }
    ],
    edges: [
      { id: 'e1', from: 'direccion', to: 'area1', route: 'elbow', arrow: 'none', color: '#ffffff' },
      { id: 'e2', from: 'direccion', to: 'area2', route: 'elbow', arrow: 'none', color: '#ffffff' },
      { id: 'e3', from: 'direccion', to: 'area3', route: 'elbow', arrow: 'none', color: '#ffffff' },
      { id: 'e4', from: 'area1', to: 'equipo1', route: 'elbow', arrow: 'none', color: '#7fe3ff' },
      { id: 'e5', from: 'area2', to: 'equipo2', route: 'elbow', arrow: 'none', color: '#7fe3ff' },
      { id: 'e6', from: 'area3', to: 'equipo3', route: 'elbow', arrow: 'none', color: '#7fe3ff' }
    ]
  },

  flujo: {
    version: 1,
    name: 'Diagrama de flujo',
    bg: { c1: '#1d4f96', c2: '#0a2350', stars: true },
    nodes: [
      { id: 'inicio', type: 'box', shape: 'ellipse', x: 400, y: 0, w: 240, h: 80, title: 'INICIO', subtitle: '', color: '#7dffb2', fill: '#155a3a', titleSize: 24, subSize: 15, glow: true },
      { id: 'paso1', type: 'box', shape: 'round', x: 400, y: 160, w: 240, h: 90, title: 'Paso 1', subtitle: 'qué se hace', color: '#e6f7ff', fill: '#1f78c8', titleSize: 24, subSize: 15, glow: true },
      { id: 'decision', type: 'box', shape: 'diamond', x: 370, y: 320, w: 300, h: 160, title: '¿Está bien?', subtitle: '', color: '#ffe36e', fill: '#7a4a12', titleSize: 22, subSize: 15, glow: true },
      { id: 'corregir', type: 'box', shape: 'round', x: 800, y: 355, w: 220, h: 90, title: 'Corregir', subtitle: 'qué se ajusta', color: '#ff6b9a', fill: '#7a1f4a', titleSize: 22, subSize: 15, glow: true },
      { id: 'paso2', type: 'box', shape: 'round', x: 400, y: 560, w: 240, h: 90, title: 'Paso 2', subtitle: 'qué se hace', color: '#e6f7ff', fill: '#1f78c8', titleSize: 24, subSize: 15, glow: true },
      { id: 'fin', type: 'box', shape: 'ellipse', x: 400, y: 730, w: 240, h: 80, title: 'FIN', subtitle: '', color: '#7dffb2', fill: '#155a3a', titleSize: 24, subSize: 15, glow: true }
    ],
    edges: [
      { id: 'e1', from: 'inicio', to: 'paso1', color: '#ffffff' },
      { id: 'e2', from: 'paso1', to: 'decision', color: '#ffffff' },
      { id: 'e3', from: 'decision', to: 'paso2', label: 'Sí', color: '#7dffb2' },
      { id: 'e4', from: 'decision', to: 'corregir', label: 'No', color: '#ff6b9a' },
      { id: 'e5', from: 'corregir', to: 'paso1', route: 'elbow', style: 'dashed', color: '#ff6b9a' },
      { id: 'e6', from: 'paso2', to: 'fin', color: '#ffffff' }
    ]
  },

  ciclo: {
    version: 1,
    name: 'Ciclo',
    bg: { c1: '#4a2a8a', c2: '#120a2e', stars: true },
    nodes: [
      { id: 'centro', type: 'text', x: 430, y: 360, w: 340, h: 80, title: 'CICLO', subtitle: 'se repite', color: '#ffffff', titleSize: 34, subSize: 16, glow: true },
      { id: 'planificar', type: 'box', shape: 'round', x: 480, y: 80, w: 240, h: 90, title: 'PLANIFICAR', subtitle: 'qué y cómo', color: '#7fe3ff', fill: '#0f4a8a', titleSize: 24, subSize: 15, glow: true },
      { id: 'hacer', type: 'box', shape: 'round', x: 880, y: 355, w: 240, h: 90, title: 'HACER', subtitle: 'llevarlo a cabo', color: '#7dffb2', fill: '#155a3a', titleSize: 24, subSize: 15, glow: true },
      { id: 'verificar', type: 'box', shape: 'round', x: 480, y: 630, w: 240, h: 90, title: 'VERIFICAR', subtitle: 'medir el resultado', color: '#ffe36e', fill: '#7a4a12', titleSize: 24, subSize: 15, glow: true },
      { id: 'ajustar', type: 'box', shape: 'round', x: 80, y: 355, w: 240, h: 90, title: 'AJUSTAR', subtitle: 'mejorar', color: '#ff6b9a', fill: '#7a1f4a', titleSize: 24, subSize: 15, glow: true }
    ],
    edges: [
      { id: 'e1', from: 'planificar', to: 'hacer', route: 'curve', color: '#ffffff' },
      { id: 'e2', from: 'hacer', to: 'verificar', route: 'curve', color: '#ffffff' },
      { id: 'e3', from: 'verificar', to: 'ajustar', route: 'curve', color: '#ffffff' },
      { id: 'e4', from: 'ajustar', to: 'planificar', route: 'curve', color: '#ffffff' }
    ]
  },

  mapa: {
    version: 1,
    name: 'Mapa mental',
    bg: { c1: '#1d4f96', c2: '#0a2350', stars: true },
    nodes: [
      { id: 'tema', type: 'box', shape: 'ellipse', x: 450, y: 330, w: 320, h: 140, title: 'TEMA CENTRAL', subtitle: '', color: '#ffffff', fill: '#7a1f4a', titleSize: 28, subSize: 16, glow: true },
      { id: 'idea1', type: 'text', x: 60, y: 80, w: 300, h: 90, title: 'IDEA 1', subtitle: 'detalle · detalle', color: '#7fe3ff', titleSize: 28, subSize: 16, glow: true },
      { id: 'idea2', type: 'text', x: 860, y: 80, w: 300, h: 90, title: 'IDEA 2', subtitle: 'detalle · detalle', color: '#7dffb2', titleSize: 28, subSize: 16, glow: true },
      { id: 'idea3', type: 'text', x: 60, y: 630, w: 300, h: 90, title: 'IDEA 3', subtitle: 'detalle · detalle', color: '#ffb454', titleSize: 28, subSize: 16, glow: true },
      { id: 'idea4', type: 'text', x: 860, y: 630, w: 300, h: 90, title: 'IDEA 4', subtitle: 'detalle · detalle', color: '#c9a2ff', titleSize: 28, subSize: 16, glow: true }
    ],
    edges: [
      { id: 'e1', from: 'tema', to: 'idea1', route: 'curve', arrow: 'none', color: '#7fe3ff' },
      { id: 'e2', from: 'tema', to: 'idea2', route: 'curve', arrow: 'none', color: '#7dffb2' },
      { id: 'e3', from: 'tema', to: 'idea3', route: 'curve', arrow: 'none', color: '#ffb454' },
      { id: 'e4', from: 'tema', to: 'idea4', route: 'curve', arrow: 'none', color: '#c9a2ff' }
    ]
  },

  blanco: {
    version: 1,
    name: 'Diagrama nuevo',
    bg: { c1: '#1d4f96', c2: '#0a2350', stars: true },
    nodes: [],
    edges: []
  }
};
