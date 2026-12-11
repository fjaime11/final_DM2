const colors=['#a95018','#245a98','#784685','#3e5048'];
const data=[
{id:'varela',type:'tp',g:0,title:'Caso Varela',sub:'La bola de nieve · TP1',desc:'Ilustración × código × narrativa policial',html:'<h3>Qué buscábamos</h3><p>Construir un misterio interactivo mediante personajes y escenarios dibujados íntegramente con p5.js. El visitante asume el rol de detective, recorre habitaciones, conversa con sospechosos, reúne pistas y formula una acusación.</p><div class="diagram"><span>Explorar</span>→<span>Encontrar pistas</span>→<span>Cuaderno</span>→<span>Acusar</span></div><div class="caption">Reinterpretación del flujo narrativo a partir del código original.</div><h3>Qué resolvimos</h3><p>Una lógica de estados conecta las habitaciones, diálogos y pistas. Los personajes modifican pequeños gestos según el acercamiento del cursor y el avance de la investigación. La ilustración pasa de ser estática a responder a las decisiones.</p><img class="media" src="assets/varela.svg" alt="Esquema ilustrado de una habitación con zonas de interacción"><div class="caption">Reinterpretación visual de la sala del proyecto, no captura de la entrega original.</div><h3>Qué cambiaría</h3><p>Revisaría la claridad de las zonas interactivas y probaría el recorrido con más usuarios para equilibrar descubrimiento y orientación.</p>',rel:['p5','narrativa','reas','lieberman','desborde','ia']},
{id:'presencia',type:'tp',g:1,title:'Presencia eléctrica',sub:'Videomapping · TP2',desc:'Arquitectura × imagen × ritmo',html:'<img class="media" src="assets/presencia-01.jpg" alt="Portada original de Presencia eléctrica"><div class="caption">Registro original · presentación del TP2 · Jaime, Manieri y Muñoz.</div><h3>Qué buscábamos</h3><p>Transformar una arquitectura aparentemente inerte mediante una energía que progresivamente la activa, altera y transforma.</p><div class="diagram"><span>Estática</span>→<span>Activación</span>→<span>Alteración</span>→<span>Colapso</span>→<span>Transformación</span></div><h3>Qué resolvimos</h3><p>El proyecto articuló geometrías, luces, pulsaciones, glitch y música. La maqueta se reinterpretó como arquitectura a escala mediante IA. El proceso incluyó Resolume Arena y After Effects, con problemas de mapeo y visualización documentados.</p><img class="media" loading="lazy" src="assets/arquitectura-06.jpg" alt="Comparación original de maqueta y edificio reinterpretado con IA"><img class="media" loading="lazy" src="assets/proceso-09.jpg" alt="Registro del proceso con Resolume y After Effects"><div class="caption">Páginas 6 y 9 de la presentación original.</div><h3>Qué cambiaría</h3><p>Destinaría más tiempo a las pruebas de proyección y a la adaptación geométrica antes del montaje final. Fue el trabajo más complejo en relación con el tiempo disponible.</p>',rel:['resolume','after','ia','espacio','tiempo','justice','ikeda','antivj']},
{id:'desborde',type:'tp',g:2,title:'DESBORDE',sub:'Obra multimedia · TP3',desc:'Emoción × programación × cuerpo',html:'<h3>Qué buscábamos</h3><p>Dar lugar a lo que contenemos mediante una obra interactiva en la que voz, movimiento y respiración dejan una huella visual. La tecnología es el medio para materializar una intención expresiva.</p><canvas class="demo" id="particle-demo" aria-label="Reinterpretación reactiva del campo de partículas de DESBORDE"></canvas><label class="demo-control">Intensidad de la descarga <input id="intensity" type="range" min="0" max="100" value="35"></label><div class="caption">Reinterpretación interactiva del sistema de partículas. No utiliza cámara ni micrófono; el cursor y el control simulan las entradas.</div><h3>Qué resolvimos</h3><p>Tres etapas acumulativas: conversación (puntos), descarga (nebulosa) y respiración (líneas). MoveNet mediante ml5.js estima puntos del cuerpo; p5.sound analiza amplitud y detecta aplausos mediante umbrales; la Web Speech API reconoce “Hola”. Las huellas permanecen y la composición final depende de cada participante.</p><div class="diagram"><span>Conversación</span>→<span>Descarga</span>→<span>Respiración</span></div><h3>Qué cambiaría</h3><p>Profundizaría las pruebas en distintas condiciones de iluminación, ruido y distancia a cámara, para que la experiencia sea más robusta.</p>',rel:['p5','ml5','sound','cuerpo','narrativa','levin','hemmer','ia']},
{id:'p5',type:'tech',g:0,title:'p5.js',sub:'Programación creativa',desc:'Dibujar, animar y diseñar comportamientos',flow:['Instrucciones, variables, mouse y teclado','setup() inicializa; draw() actualiza; funciones y estados transforman parámetros','Imagen interactiva en canvas'],html:'<h3>Posibilidades</h3><p>Permite diseñar gráficos originales, estados narrativos y sistemas generativos, desde personajes hasta partículas.</p><h3>Límites y elección</h3><p>La complejidad exige organizar el código y cuidar el rendimiento. Lo elegiría cuando las reglas de comportamiento sean parte del lenguaje visual, no para editar un video lineal.</p>',url:'https://p5js.org/',rel:['varela','desborde','reas','lieberman']},
{id:'resolume',type:'tech',g:1,title:'Resolume Arena',sub:'Video expandido',desc:'Composición y mapping en tiempo real',flow:['Clips, fuentes y controles','Capas, mezcla, efectos y ajuste de segmentos de salida','Proyección adaptada a una superficie'],html:'<h3>Posibilidades</h3><p>La mezcla en vivo permite sincronizar visuales y música, intervenir arquitectura y diseñar experiencias audiovisuales en eventos.</p><h3>Límites y elección</h3><p>El resultado depende de la calibración, del proyector y de la geometría real. Lo elegiría para mapping y composición en vivo; para animaciones cuadro a cuadro, After Effects ofrece otro tipo de control.</p>',url:'https://resolume.com/',rel:['presencia','after','justice','antivj']},
{id:'after',type:'tech',g:1,title:'After Effects',sub:'Composición audiovisual',desc:'Control temporal y composición por capas',flow:['Capas, imágenes y formas','Fotogramas clave, máscaras, efectos y composición','Secuencia audiovisual renderizada'],html:'<h3>Posibilidades</h3><p>Permite planificar con precisión ritmo, movimiento y transformaciones visuales.</p><h3>Límites y elección</h3><p>El render previo dificulta responder a datos inesperados en vivo. Lo elegiría para preparar material audiovisual que luego pueda mezclarse o mapearse en Resolume.</p>',url:'https://www.adobe.com/products/aftereffects.html',rel:['presencia','resolume','tiempo']},
{id:'ml5',type:'tech',g:2,title:'ml5.js',sub:'Aprendizaje automático',desc:'El cuerpo como dato',flow:['Fotogramas de la cámara','Modelo MoveNet estima puntos articulares y niveles de confianza','Coordenadas para influir en partículas'],html:'<h3>Posibilidades</h3><p>Permite que las manos y el movimiento corporal funcionen como interfaz sin controles físicos.</p><h3>Límites y elección</h3><p>La detección puede fallar con oclusiones, poca luz o bajo rendimiento. Lo elegiría para interacción corporal; no interpreta por sí mismo emociones ni reconoce el significado de la voz.</p>',url:'https://ml5js.org/',rel:['desborde','cuerpo','hemmer']},
{id:'sound',type:'tech',g:2,title:'p5.sound',sub:'Audio reactivo',desc:'La señal sonora como entrada visual',flow:['Señal del micrófono','Análisis de amplitud, umbrales y detección de picos','Modulación gráfica y avance por aplauso'],html:'<h3>Posibilidades</h3><p>Relaciona volumen y ritmo con la imagen en tiempo real.</p><h3>Límites y elección</h3><p>El ruido ambiental y la sensibilidad requieren calibración; un pico no siempre es un aplauso. Lo elegiría para reactividad sonora y no para transcribir lenguaje, función de la Web Speech API.</p>',url:'https://p5js.org/reference/p5.sound/',rel:['desborde','levin','tiempo']},
{id:'ia',type:'tech',g:3,title:'IA generativa',sub:'Herramienta transversal',desc:'Exploración de alternativas para los tres trabajos',flow:['Consigna, referencias o materiales del proyecto','Generación y revisión de variantes','Propuestas para evaluar e integrar al trabajo'],html:'<h3>Posibilidades</h3><p>Usamos IA generativa en Caso Varela, Presencia eléctrica y DESBORDE. En Presencia eléctrica permitió imaginar la maqueta como arquitectura a escala.</p><h3>Límites y elección</h3><p>Puede modificar geometrías o producir resultados físicamente inviables. La usaría para explorar hipótesis y contrastaría sus resultados con las necesidades de cada trabajo.</p>',rel:['varela','presencia','desborde','espacio']},
{id:'reas',type:'ref',g:0,title:'Casey Reas',sub:'Process',desc:'Reglas como materia visual',html:'<p>Sus obras Process exploran sistemas de instrucciones que dan lugar a formas y comportamientos visuales. Me interesa la idea de diseñar las reglas de una imagen en lugar de determinar cada uno de sus detalles. Dialoga con el dibujo programado de Caso Varela y las partículas de DESBORDE.</p>',url:'https://reas.com/',rel:['p5','varela','desborde']},
{id:'lieberman',type:'ref',g:0,title:'Zach Lieberman',sub:'Daily Sketches',desc:'Código como práctica gráfica',html:'<p>Sus experimentos diarios con código creativo muestran cómo reglas sencillas pueden generar variaciones visuales expresivas. Lo relaciono con la posibilidad de incorporar la programación al proceso de diseño gráfico, como en Caso Varela.</p>',url:'https://zach.li/',rel:['p5','varela']},
{id:'ikeda',type:'ref',g:1,title:'Ryoji Ikeda',sub:'test pattern',desc:'Datos, ritmo y percepción',html:'<p>test pattern transforma datos en patrones audiovisuales de alto contraste. Me interesa cómo el ritmo y la escala modifican la percepción del espacio, una relación que atraviesa Presencia eléctrica.</p>',url:'https://www.ryojiikeda.com/project/testpattern/',rel:['presencia','tiempo','espacio']},
{id:'antivj',type:'ref',g:1,title:'AntiVJ',sub:'Proyección y arquitectura',desc:'El soporte físico como parte de la imagen',html:'<p>El colectivo explora proyecciones y experiencias audiovisuales dependientes del espacio. Es pertinente para pensar la arquitectura como parte de la obra y no como una superficie neutra, tal como buscamos en Presencia eléctrica.</p>',url:'https://www.antivj.com/',rel:['presencia','resolume','espacio']},
{id:'justice',type:'ref',g:1,title:'Justice',sub:'Visuales en vivo',desc:'Música, iluminación y geometría',html:'<p>Fue el referente musical documentado en el TP2. Sus puestas en vivo vinculan música electrónica, iluminación y estructuras geométricas. Su trabajo conecta con mi interés por las aplicaciones de Resolume en eventos de música electrónica.</p>',url:'https://justice.church/',rel:['presencia','resolume','tiempo']},
{id:'levin',type:'ref',g:2,title:'Golan Levin y Zach Lieberman',sub:'Messa di Voce',desc:'La voz convertida en imagen',html:'<p>La obra explora la transformación de vocalizaciones de los intérpretes en formas gráficas en tiempo real. Dialoga con DESBORDE por la utilización expresiva de la voz como entrada de un sistema visual, más allá del significado literal de las palabras.</p>',url:'https://www.flong.com/archive/projects/messa/',rel:['sound','desborde','cuerpo']},
{id:'hemmer',type:'ref',g:2,title:'Rafael Lozano-Hemmer',sub:'Pulse Room',desc:'La presencia deja una huella',html:'<p>Pulse Room transforma el pulso de los participantes en destellos de luz. Me interesa que la acción corporal sea necesaria para completar la obra y que cada intervención contribuya al conjunto, como ocurre con la huella acumulativa en DESBORDE.</p>',url:'https://www.lozano-hemmer.com/pulse_room.php',rel:['desborde','cuerpo','ml5']},
{id:'narrativa',type:'concept',g:0,title:'Narrativa e interacción',sub:'Decisiones y estados',desc:'Del espectador al participante',html:'<p>Una narrativa interactiva no se agota en una secuencia prefijada. Las acciones del usuario modifican el estado del sistema. Caso Varela lo materializa mediante la investigación; DESBORDE, mediante acciones corporales y sonoras que hacen avanzar la experiencia.</p>',rel:['varela','desborde','p5']},
{id:'espacio',type:'concept',g:1,title:'Espacio',sub:'Medios expandidos',desc:'La imagen excede la pantalla',html:'<p>El videomapping integra forma física y lenguaje audiovisual: cada plano condiciona la composición. El espacio se convierte en una variable de diseño, no en un mero contenedor. La simulación arquitectónica permite imaginar otras escalas de exhibición.</p>',rel:['presencia','resolume','ia','antivj']},
{id:'tiempo',type:'concept',g:1,title:'Tiempo y ritmo',sub:'Imagen dinámica',desc:'Loop, transición y respuesta',html:'<p>El tiempo puede estar pautado por una secuencia audiovisual, organizado mediante estados o depender de datos en tiempo real. Presencia eléctrica emplea una narrativa en bucle; DESBORDE acumula una composición a través de las acciones de cada persona.</p>',rel:['presencia','desborde','after','sound','ikeda']},
{id:'cuerpo',type:'concept',g:2,title:'Cuerpo y participación',sub:'Arte multimedia',desc:'La persona como coautora',html:'<p>La obra interactiva configura condiciones para que el participante transforme la experiencia. En DESBORDE, el cuerpo y la voz son entradas del sistema, mientras la imagen conserva la huella de las acciones. El resultado no se define enteramente de antemano.</p>',rel:['desborde','ml5','sound','levin','hemmer']}
];
const types={tp:'Producción',tech:'Tecnología',ref:'Referente',concept:'Concepto'};const byId=Object.fromEntries(data.map(d=>[d.id,d]));
const desktop={varela:[24,37],presencia:[76,37],desborde:[50,75],p5:[14,16],resolume:[85,16],after:[94,48],ml5:[36,93],sound:[64,93],ia:[50,46],narrativa:[11,58],espacio:[66,15],tiempo:[50,34],cuerpo:[50,60]};
const mobile={varela:[23,25],presencia:[76,25],desborde:[50,72],p5:[15,15],resolume:[82,15],after:[83,36],ml5:[23,84],sound:[77,84],ia:[53,39],narrativa:[25,38],espacio:[65,9],tiempo:[50,51],cuerpo:[23,62]};
const nodes = document.querySelector('#nodes');
const canvas = document.querySelector('#field');
const mapField = canvas.parentElement;
const ctx = canvas.getContext('2d');
const mapButtons = new Map();
const edges = new Map();
const anchors = ['varela', 'presencia', 'desborde'];
const connectionPanel = document.querySelector('#map-connections-content');
const connectionNotes = [
  ['ia', 'varela', 'Usamos IA generativa para desarrollar todo el código del misterio interactivo.'],
  ['ia', 'presencia', 'La usamos principalmente para generar una imagen de la maqueta reinterpretada como un edificio real.'],
  ['ia', 'desborde', 'Usamos IA generativa para desarrollar el código de la experiencia interactiva.'],
  ['ml5', 'desborde', 'El movimiento del cuerpo se convierte en datos que modifican las partículas.'],
  ['tiempo', 'presencia', 'El ritmo está pautado por una secuencia audiovisual que vuelve a empezar en bucle.'],
  ['tiempo', 'desborde', 'Las acciones del público activan las etapas y van construyendo la imagen con el tiempo.'],
  ['narrativa', 'varela', 'Las decisiones del detective cambian los estados de la investigación.'],
  ['narrativa', 'desborde', 'La voz, el movimiento y la respiración hacen avanzar la experiencia.'],
  ['espacio', 'presencia', 'La geometría de la maqueta condiciona cómo se compone y se proyecta la imagen.'],
  ['cuerpo', 'desborde', 'Los gestos y la voz dejan huellas que se acumulan en la composición.'],
];
const connectionHint = connectionPanel.firstElementChild;
let displayedNode;

const conceptControl = document.querySelector('.concept-control');
const conceptPicker = document.querySelector('#map-concept');
const mapInstruction = document.querySelector('#map-instruction');
const projectInstruction = mapInstruction.textContent;
const modeButtons = document.querySelectorAll('[data-map-mode]');
const resetMap = document.querySelector('#reset');
let conceptMode = false;

function showConnectionNotes(id) {
  if (id === displayedNode) return;
  displayedNode = id;
  const notes = connectionNotes.filter(([from, to]) =>
    from === id || (!conceptMode && to === id && byId[from].type !== 'concept')
  );
  if (!notes.length) {
    connectionPanel.replaceChildren(connectionHint);
    return;
  }

  const list = document.createElement('ul');
  for (const [from, to, explanation] of notes) {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = byId[from].title + ' → ' + byId[to].title;
    const text = document.createElement('p');
    text.textContent = explanation;
    item.append(label, text);
    list.append(item);
  }
  connectionPanel.replaceChildren(list);
}


for (const id of Object.keys(desktop)) {
  for (const related of byId[id].rel) {
    if (!desktop[related]) continue;
    const key = [id, related].sort().join(':');
    if (!edges.has(key)) edges.set(key, [id, related]);
  }
}

let coords = desktop;
let width, height;
const positions = new Map();
let hovered = null, focused = null, selected = null;
let filter = 'all';
const dialog = document.querySelector('#detail');
let currentDemo = 0;

for (const id of Object.keys(desktop)) {
  const item = byId[id];
  const button = document.createElement('button');
  button.className = 'node ' + item.type;
  button.style.color = colors[item.g];
  button.textContent = item.title;
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovered = id;
    highlightMap();
  });
  button.addEventListener('pointerleave', () => {
    if (hovered !== id) return;
    hovered = null;
    highlightMap();
  });
  button.addEventListener('focus', () => {
    focused = id;
    highlightMap();
  });
  button.addEventListener('blur', () => {
    focused = null;
    highlightMap();
  });
  button.addEventListener('click', () => {
    selected = id;
    highlightMap();
    open(id);
  });
  mapButtons.set(id, button);
  nodes.appendChild(button);
}

function renderNodes() {
  coords = innerWidth <= 760 ? mobile : desktop;
  const rect = canvas.getBoundingClientRect();
  width = rect.width;
  height = rect.height;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  highlightMap();
}

function positionMap(groupInView) {
  const compact = coords === mobile;
  for (const [id, [x, y]] of Object.entries(coords)) {
    const group = byId[id].g;
    const [originX, originY] = coords[anchors[group]] ?? [x, y];
    const scale = groupInView === -1 ? 1 : group === groupInView ? (compact ? 1.12 : 1.24) : (compact ? 0.9 : 0.82);
    const button = mapButtons.get(id);
    const marginX = button.offsetWidth * scale / 2 + 4;
    const marginY = button.offsetHeight * scale / 2 + 4;
    const px = (originX + (x - originX) * scale) * width / 100;
    const py = (originY + (y - originY) * scale) * height / 100;
    const centerX = Math.min(width - marginX, Math.max(marginX, px));
    const centerY = Math.min(height - marginY, Math.max(marginY, py));
    positions.set(id, [centerX, centerY]);
    button.style.left = centerX + 'px';
    button.style.top = centerY + 'px';
    button.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
  }
}

function positionConcept(concept, links) {
  const groups = [[], []];
  for (const id of links) groups[byId[id].type === 'tp' ? 0 : 1].push(id);
  const layout = new Map([[concept, [50, 25]]]);
  const distantConcepts = [...conceptPicker.options].map(option => option.value).filter(id => id !== concept);
  distantConcepts.forEach((id, index) => layout.set(id, [17 + index * 33, 7]));
  groups.forEach((group, row) => {
    const y = row === 0 ? 49 : 77;
    group.forEach((id, index) => {
      const x = group.length === 1 ? 50 : 22 + 56 * index / (group.length - 1);
      layout.set(id, [x, y]);
    });
  });

  for (const [id, button] of mapButtons) {
    const placement = layout.get(id);
    button.hidden = !placement;
    button.disabled = distantConcepts.includes(id);
    if (!placement) continue;
    const [x, y] = placement;
    const margin = button.offsetWidth / 2 + 4;
    const centerX = Math.min(width - margin, Math.max(margin, x * width / 100));
    const centerY = y * height / 100;
    positions.set(id, [centerX, centerY]);
    button.style.left = centerX + 'px';
    button.style.top = centerY + 'px';
    button.style.transform = 'translate(-50%, -50%)';
  }
}

function point(id) {
  return positions.get(id);
}

function highlightMap() {
  const concept = conceptMode ? conceptPicker.value : null;
  const active = hovered ?? focused ?? selected;
  showConnectionNotes(concept ?? active);
  // Keep the focused group in place when the pointer enters a secondary node.
  const zoomAnchor = anchors.includes(hovered) ? hovered : focused ?? active;
  const groupInView = conceptMode ? -1 : anchors.indexOf(zoomAnchor);
  const related = new Set();
  const emphasized = [];
  const conceptEdges = [];

  for (const edge of edges.values()) {
    const [from, to] = edge;
    if (from === concept || to === concept) {
      related.add(from === concept ? to : from);
      conceptEdges.push(edge);
    }
    if (conceptMode || (from !== active && to !== active)) continue;
    related.add(from === active ? to : from);
    emphasized.push(edge);
  }

  if (concept) {
    positionConcept(concept, related);
  } else {
    for (const button of mapButtons.values()) {
      button.hidden = false;
      button.disabled = false;
    }
    positionMap(groupInView);
  }

  for (const [id, button] of mapButtons) {
    button.classList.toggle('is-active', id === (concept ?? active));
    button.classList.toggle('is-explored', conceptMode && id === active && id !== concept);
    button.classList.toggle('is-related', related.has(id));
  }

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#9b9e9133';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let x = 0; x < width; x += 24) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = 0; y < height; y += 24) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  const fieldAnchors = concept ? [concept] : anchors;
  fieldAnchors.forEach(id => {
    const group = byId[id].g;
    const [x, y] = point(id);
    const scale = groupInView === -1 ? 1 : group === groupInView ? 1.24 : 0.76;
    ctx.strokeStyle = colors[group] + '40';
    for (let ring = 0; ring < 30; ring++) {
      const radius = (24 + ring * Math.min(width, height) * 0.006) * scale;
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 1.65, radius * 0.7, (group - 1) * 0.9 + ring * 0.105, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  function drawEdge([from, to], color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(...point(from));
    ctx.lineTo(...point(to));
    ctx.stroke();
  }

  ctx.lineWidth = 1;
  for (const edge of concept ? [] : edges.values()) {
    const [from, to] = edge;
    const crossesGroups = byId[from].g !== byId[to].g;
    drawEdge(edge, crossesGroups || !active ? '#20252266' : '#20252230');
  }
  if (concept) {
    ctx.lineWidth = 3;
    for (const edge of conceptEdges) drawEdge(edge, colors[byId[concept].g]);
  }
  if (active && !conceptMode) {
    ctx.lineWidth = 3;
    for (const edge of emphasized) drawEdge(edge, colors[byId[active].g]);
  }
}

modeButtons.forEach(button => button.addEventListener('click', () => {
  const nextMode = button.dataset.mapMode === 'concept';
  if (nextMode === conceptMode) return;
  conceptMode = nextMode;
  displayedNode = undefined;
  hovered = null;
  focused = null;
  selected = null;
  modeButtons.forEach(mode => mode.setAttribute('aria-pressed', mode === button));
  conceptControl.hidden = !conceptMode;
  mapField.classList.toggle('is-concept-view', conceptMode);
  resetMap.textContent = conceptMode ? 'Restablecer concepto' : 'Limpiar selección';
  mapInstruction.textContent = conceptMode
    ? 'Usá el selector para cambiar de concepto y ver los trabajos y herramientas vinculados.'
    : projectInstruction;
  renderNodes();
}));

conceptPicker.addEventListener('change', () => {
  selected = null;
  highlightMap();
});

resetMap.addEventListener('click', () => {
  if (conceptMode) conceptPicker.selectedIndex = 0;
  hovered = null;
  focused = null;
  selected = null;
  highlightMap();
});
window.addEventListener('resize', renderNodes);
function cards(){document.querySelector('#cards').innerHTML=data.filter(d=>filter==='all'||d.type===filter).map(d=>'<button class="card" data-id="'+d.id+'"><small style="color:'+colors[d.g]+'">'+types[d.type]+' / '+d.sub+'</small><strong>'+d.title+'</strong><p>'+d.desc+'</p></button>').join('');document.querySelectorAll('.card').forEach(b=>b.onclick=()=>open(b.dataset.id))}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(k=>k.setAttribute('aria-pressed',k===b));cards()});
function open(id){let d=byId[id];document.querySelector('#detail-type').textContent=types[d.type]+' / '+d.sub;document.querySelector('#detail-body').innerHTML='<h2 style="color:'+colors[d.g]+'">'+d.title+'</h2><p><strong>'+d.desc+'</strong></p>'+(d.flow?'<div class="flow">'+d.flow.map((v,i)=>'<div><b>'+['ENTRADA','PROCESO','SALIDA'][i]+'</b>'+v+'</div>').join('')+'</div>':'')+d.html+(d.url?'<a class="source" href="'+d.url+'" target="_blank" rel="noopener">Consultar sitio del referente o herramienta</a>':'')+'<h3>Conexiones</h3><div class="related">'+d.rel.map(k=>'<button data-related="'+k+'">'+byId[k].title+'</button>').join('')+'</div>';document.querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>open(b.dataset.related));if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.querySelector('#close').focus();currentDemo++;if(id==='desborde')particles(currentDemo)}
document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function particles(token){const c=document.querySelector('#particle-demo'),g=c.getContext('2d');let W=c.width=c.clientWidth,H=c.height=c.clientHeight;let ps=Array.from({length:700},(_,i)=>({x:W/2+Math.cos(i*2.4)*Math.sqrt(i)*5,y:H/2+Math.sin(i*2.4)*Math.sqrt(i)*3}));let m={x:W/2,y:H/2};c.onpointermove=e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}};function tick(){if(!dialog.open||token!==currentDemo)return;g.fillStyle='#171d241a';g.fillRect(0,0,W,H);const k=+document.querySelector('#intensity').value/100;ps.forEach((p,i)=>{let dx=p.x-m.x,dy=p.y-m.y,dist=Math.hypot(dx,dy)||1;p.x+=dx/dist*Math.max(0,1-dist/100)*k*5+Math.sin(i)*.25;p.y+=dy/dist*Math.max(0,1-dist/100)*k*5+Math.cos(i)*.25;if(p.x<0||p.x>W||p.y<0||p.y>H){p.x=W/2+(Math.random()-.5)*90;p.y=H/2+(Math.random()-.5)*90}g.fillStyle=['#9dccdc','#b5a1d1','#e2b3bb'][i%3];g.fillRect(p.x,p.y,1.5,1.5)});if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(tick)}tick()}
renderNodes();cards();
