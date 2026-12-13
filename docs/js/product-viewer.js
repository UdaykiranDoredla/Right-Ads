import { allProducts } from './catalog.js';

let THREE;

function artwork(title, subtitle, background = '#172b43', accent = '#62e6ff') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(800, 120, 170, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101a2d';
  ctx.fillRect(0, 0, 1024, 44);
  ctx.fillStyle = '#eff7ff';
  ctx.font = '500 22px monospace';
  ctx.fillText('RIGHT ADS     /     MADE TO BE SEEN', 44, 29);
  ctx.font = '800 114px Arial, sans-serif';
  ctx.letterSpacing = '-8px';
  ctx.fillText(title, 56, 305);
  ctx.fillStyle = accent;
  ctx.font = '700 65px Arial, sans-serif';
  ctx.fillText(subtitle, 58, 385);
  ctx.fillStyle = '#c7d7eb';
  ctx.font = '500 20px monospace';
  ctx.fillText('DESIGN  /  PRINT  /  INSTALL', 60, 570);
  return new THREE.CanvasTexture(canvas);
}

function metal(materialColor = 0x525e52, roughness = 0.3, metalness = 0.82) {
  return new THREE.MeshStandardMaterial({ color: materialColor, roughness, metalness });
}

function box(parent, size, material, position = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinderBetween(parent, start, end, radius, material, radialSegments = 16) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = new THREE.Vector3().subVectors(b, a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), radialSegments), material);
  mesh.position.copy(a).add(b).multiplyScalar(.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function makePanel(parent, width, height, texture, glow = false) {
  box(parent, [width + .13, height + .13, .12], metal(0x414c43, .25), [0, 0, 0]);
  const faceMaterial = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: .42,
    metalness: .08,
    emissive: glow ? new THREE.Color(0x62e6ff) : new THREE.Color(0x000000),
    emissiveMap: glow ? texture : null,
    emissiveIntensity: glow ? .4 : 0,
    side: THREE.DoubleSide
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), faceMaterial);
  face.position.z = .066;
  face.castShadow = true;
  parent.add(face);
}

function buildBlacklight(group) {
  const texture = artwork('MAKE IT', 'MATTER.', '#102842', '#62e6ff');
  makePanel(group, 2.18, 1.36, texture, true);
  const steel = metal(0x697466, .2, .9);
  cylinderBetween(group, [-.72, -.7, -.02], [-.85, -1.75, -.18], .045, steel);
  cylinderBetween(group, [.72, -.7, -.02], [.85, -1.75, -.18], .045, steel);
  cylinderBetween(group, [-.88, -1.72, -.18], [.88, -1.72, -.18], .04, steel);
  const glow = new THREE.PointLight(0x62e6ff, 8, 5);
  glow.position.set(0, .15, .45);
  group.add(glow);
}

function buildHoarding(group) {
  const texture = artwork('GO BIG', 'GET SEEN.', '#e8ca7a', '#e46747');
  makePanel(group, 2.65, 1.35, texture);
  const steel = metal(0x69756a, .24, .88);
  cylinderBetween(group, [-.9, -.7, -.08], [-1.1, -2.1, -.22], .07, steel);
  cylinderBetween(group, [0, -.7, -.08], [0, -2.1, -.22], .07, steel);
  cylinderBetween(group, [.9, -.7, -.08], [1.1, -2.1, -.22], .07, steel);
  cylinderBetween(group, [-1.13, -2.08, -.22], [1.13, -2.08, -.22], .055, steel);
  cylinderBetween(group, [-1.1, -.8, -.05], [1.1, -.8, -.05], .04, steel);
  const ground = new THREE.Mesh(new THREE.BoxGeometry(2.5, .06, .42), metal(0x333a34));
  ground.position.set(0, -2.12, -.1);
  group.add(ground);
}

function buildKeychain(group) {
  const brass = new THREE.MeshStandardMaterial({ color: 0xb8a46a, metalness: .84, roughness: .22 });
  const bodyMaterial = new THREE.MeshStandardMaterial({ map: artwork('RIGHT', 'ADS', '#263c31', '#d4f77c'), metalness: .2, roughness: .28 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, .9, .18), bodyMaterial);
  body.position.set(-.1, -.12, 0);
  body.rotation.z = -.12;
  body.castShadow = true;
  group.add(body);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.43, .075, 18, 60), brass);
  ring.position.set(.98, .55, -.01);
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = true;
  group.add(ring);
  cylinderBetween(group, [.72, .26, 0], [.88, .4, 0], .1, brass, 20);
  const eye = new THREE.Mesh(new THREE.TorusGeometry(.17, .045, 12, 36), brass);
  eye.position.set(.58, .19, .11);
  eye.rotation.z = -.12;
  group.add(eye);
}

function buildAuto(group) {
  const body = new THREE.MeshStandardMaterial({ color: 0xe7c348, roughness: .4, metalness: .12 });
  const dark = metal(0x25312d, .42, .5);
  box(group, [1.45, .55, .78], body, [0, -.55, 0]);
  box(group, [.72, .55, .75], body, [.3, -.04, 0]);
  box(group, [.58, .38, .025], new THREE.MeshStandardMaterial({ color: 0x76b7b3, roughness: .12, metalness: .25 }), [.34, .04, .39]);
  box(group, [.44, .27, .02], new THREE.MeshStandardMaterial({ color: 0x222c27 }), [-.37, -.31, .402]);
  for (const x of [-.48, .48]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .13, 32), dark);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, -.88, .38);
    wheel.castShadow = true;
    group.add(wheel);
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(.98, .24), new THREE.MeshBasicMaterial({ map: artwork('RIGHT ADS', 'ON THE MOVE', '#20362b', '#f2cb4e') }));
  sign.position.set(0, -.55, .394);
  group.add(sign);
}

function buildFlex(group) {
  const texture = artwork('MAKE IT', 'VISIBLE.', '#17334d', '#ffc857');
  makePanel(group, 2.35, 1.32, texture);
  const tube = metal(0x89938a, .24, .82);
  cylinderBetween(group, [-1.2, .73, .01], [1.2, .73, .01], .035, tube);
  cylinderBetween(group, [-1.2, -.73, .01], [1.2, -.73, .01], .035, tube);
}

function buildFluteBoard(group) {
  const texture = artwork('GOOD', 'IDEAS.', '#eee8d5', '#eb744b');
  makePanel(group, 2.05, 1.42, texture);
  const edge = metal(0xe0d4b2, .62, .08);
  for (let i = 0; i < 9; i++) {
    const rib = box(group, [.024, 1.42, .06], edge, [-1.02 + i * .255, 0, -.105]);
    rib.castShadow = false;
  }
}

function buildOneWay(group) {
  const frame = metal(0x55615a, .22, .75);
  const glass = new THREE.MeshStandardMaterial({ color: 0x5eaaa0, transparent: true, opacity: .56, roughness: .17, metalness: .15, side: THREE.DoubleSide });
  box(group, [2.2, 1.5, .055], glass);
  for (const x of [-1.12, 1.12]) box(group, [.07, 1.62, .1], frame, [x, 0, .02]);
  for (const y of [-.78, .78]) box(group, [2.28, .07, .1], frame, [0, y, .02]);
  const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1.46, .62), new THREE.MeshBasicMaterial({ map: artwork('SEE OUT.', 'STAND OUT.', '#17433e', '#bfff50'), transparent: true }));
  sticker.position.set(0, .05, .04);
  group.add(sticker);
}

function buildWallSticker(group) {
  const wall = metal(0xb6b7a8, .76, .04);
  box(group, [2.65, 1.75, .12], wall);
  const mural = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: artwork('MAKE', 'SPACE.', '#2b4638', '#df7756') }));
  mural.position.z = .067;
  group.add(mural);
  const dots = [ [-.8, -.42, 0.08], [.9, .52, 0.075], [.75, -.58, .06] ];
  dots.forEach(([x, y, radius], index) => {
    const sticker = new THREE.Mesh(new THREE.CircleGeometry(radius, 40), new THREE.MeshStandardMaterial({ color: index === 1 ? 0xffc857 : 0xf4f7ff, roughness: .35 }));
    sticker.position.set(x, y, .08);
    group.add(sticker);
  });
}

function buildIdCard(group) {
  const texture = artwork('RIGHT ADS', 'YOUR ID.', '#172b43', '#62e6ff');
  makePanel(group, .9, 1.25, texture);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.34, .035, 12, 48), metal(0x91a09a, .22, .84));
  ring.position.set(0, .87, 0);
  group.add(ring);
  cylinderBetween(group, [0, .62, .01], [0, .7, .01], .065, metal(0x91a09a));
}

function buildFile(group) {
  const cover = new THREE.MeshStandardMaterial({ color: 0x537b69, roughness: .48, metalness: .06 });
  box(group, [1.12, 1.48, .2], cover);
  box(group, [.18, 1.5, .23], metal(0xd0bb77, .48, .2), [-.48, 0, .02]);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(.78, .9), new THREE.MeshBasicMaterial({ map: artwork('RIGHT', 'ADS.', '#e5e1cc', '#e47a54') }));
  panel.position.set(.1, .04, .108);
  group.add(panel);
  const label = new THREE.Mesh(new THREE.BoxGeometry(.42, .12, .02), new THREE.MeshStandardMaterial({ color: 0xe9dfbc }));
  label.position.set(.2, -.54, .12);
  group.add(label);
}

function buildBookLabel(group) {
  const book = new THREE.MeshStandardMaterial({ color: 0xe0bd65, roughness: .56 });
  box(group, [1.05, 1.42, .25], book);
  box(group, [1.02, 1.37, .08], metal(0xe5dfc9, .65, .05), [0, 0, .14]);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(.7, .48), new THREE.MeshBasicMaterial({ map: artwork('MY BOOK', 'RIGHT ADS', '#1b3450', '#ffc857') }));
  panel.position.z = .185;
  group.add(panel);
}

function buildOffset(group) {
  const paper = new THREE.MeshStandardMaterial({ color: 0xece8db, roughness: .82 });
  for (let i = 0; i < 10; i++) box(group, [1.7, .035, 1.05], paper, [0, -.7 + i * .034, 0]);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.05), new THREE.MeshBasicMaterial({ map: artwork('PRINT', 'IN COLOUR.', '#214b3b', '#ed754d') }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = -.33;
  group.add(top);
}

function buildBrochure(group) {
  const left = new THREE.Mesh(new THREE.BoxGeometry(.95, 1.42, .07), new THREE.MeshStandardMaterial({ map: artwork('RIGHT', 'ADS', '#17334d', '#62e6ff'), roughness: .46 }));
  left.position.set(-.48, 0, 0);
  left.rotation.y = -.14;
  group.add(left);
  const right = new THREE.Mesh(new THREE.BoxGeometry(.95, 1.42, .05), new THREE.MeshStandardMaterial({ map: artwork('PRINT', 'STUDIO', '#f0e8d2', '#e66e4d'), roughness: .5 }));
  right.position.set(.48, 0, -.02);
  right.rotation.y = .14;
  group.add(right);
}

function buildPamphlet(group) {
  makePanel(group, 1.5, 1.9, artwork('A BIG', 'IDEA.', '#cf674c', '#f1d278'));
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1.9), new THREE.MeshBasicMaterial({ color: 0xf1ead8, side: THREE.DoubleSide }));
  sheet.position.set(.38, 0, .08);
  sheet.rotation.y = -.07;
  group.add(sheet);
}

function buildCalendar(group) {
  const page = new THREE.MeshStandardMaterial({ map: artwork('RIGHT ADS', '2026', '#ece5d3', '#e87b53'), roughness: .56 });
  box(group, [1.25, 1.05, .055], page, [0, .32, 0]);
  const stand = metal(0x53685b, .32, .58);
  cylinderBetween(group, [-.56, -.28, -.03], [-.72, -1.05, -.32], .035, stand);
  cylinderBetween(group, [.56, -.28, -.03], [.72, -1.05, -.32], .035, stand);
  cylinderBetween(group, [-.72, -1.05, -.32], [.72, -1.05, -.32], .035, stand);
  const rings = metal(0xb4a16c, .24, .86);
  for (let i = 0; i < 6; i++) cylinderBetween(group, [-.48 + i * .19, .88, .03], [-.48 + i * .19, .7, .03], .025, rings, 12);
}

function buildBillBook(group) {
  const cover = new THREE.MeshStandardMaterial({ map: artwork('RIGHT ADS', 'BILL BOOK', '#344d3d', '#e4c46b'), roughness: .5 });
  box(group, [1.4, 1.12, .1], cover);
  const pages = new THREE.MeshStandardMaterial({ color: 0xe8e4d7, roughness: .78 });
  for (let i = 0; i < 8; i++) box(group, [1.36, 1.08, .018], pages, [0, 0, -.07 - i * .02]);
  box(group, [.05, 1.13, .12], metal(0xd8bd69, .58, .1), [-.65, 0, .01]);
}

function buildVehicle(group) {
  const body = new THREE.MeshStandardMaterial({ color: 0xeef2f9, roughness: .38, metalness: .22 });
  const stripe = new THREE.MeshStandardMaterial({ color: 0x2f6bff, roughness: .34, metalness: .18 });
  box(group, [2.4, .95, 1.05], body, [0, -.25, 0]);
  box(group, [2.42, .34, 1.07], stripe, [0, -.78, 0]);
  box(group, [2.1, .1, 1.0], metal(0xd4dae6, .5, .2), [0, .3, 0]);
  for (const x of [-.62, -.18, .26, .7]) {
    box(group, [.36, .34, .02], new THREE.MeshStandardMaterial({ color: 0x8fc9f2, roughness: .12, metalness: .35 }), [x, .04, .54]);
  }
  const wrap = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .52), new THREE.MeshBasicMaterial({ map: artwork('YOUR BRAND', 'ON THE BUS', '#13233d', '#62e6ff') }));
  wrap.position.set(-.05, -.3, .535);
  group.add(wrap);
  const dark = metal(0x1c2431, .5, .35);
  for (const x of [-.78, .78]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .16, 26), dark);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, -.92, .5);
    wheel.castShadow = true;
    group.add(wheel);
    const far = wheel.clone();
    far.position.z = -.5;
    group.add(far);
  }
}

function buildMural(group) {
  const wall = metal(0x9aa3ae, .78, .03);
  box(group, [2.7, 1.8, .16], wall);
  const paint = new THREE.Mesh(new THREE.PlaneGeometry(2.42, 1.5), new THREE.MeshBasicMaterial({ map: artwork('PAINTED', 'ON THE WALL', '#20413a', '#ffc857') }));
  paint.position.z = .085;
  group.add(paint);
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .5, 20), metal(0xd8b64a, .6, .1));
  roller.rotation.z = Math.PI / 2;
  roller.position.set(.9, -.95, .35);
  group.add(roller);
}

function buildGlow(group) {
  const texture = artwork('GLOW SIGN', 'OPEN 24 HOURS', '#0c1830', '#62e6ff');
  makePanel(group, 2.3, 1.15, texture, true);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.35, .05), new THREE.MeshStandardMaterial({ color: 0x0e1a2e, roughness: .6 }));
  edge.position.z = -.08;
  group.add(edge);
  const tube = new THREE.MeshBasicMaterial({ color: 0xdff5ff });
  for (const y of [-.62, .62]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.34, .045, .045), tube);
    bar.position.set(0, y, .09);
    group.add(bar);
  }
  const light = new THREE.PointLight(0x9fe8ff, 9, 4.5);
  light.position.set(0, 0, .8);
  group.add(light);
}

function buildAcrylic(group) {
  const wall = metal(0x2a3344, .82, .05);
  box(group, [2.6, 1.7, .12], wall);
  const letters = artwork('RIGHT', 'ADS', '#1b2740', '#ffd166');
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .9), new THREE.MeshStandardMaterial({ map: letters, roughness: .3, metalness: .25 }));
  face.position.z = .075;
  group.add(face);
  const stud = metal(0xb9c4d6, .22, .85);
  for (let i = 0; i < 4; i++) {
    const bar = box(group, [.34, .34, .1], stud, [-.78 + i * .52, .72, .12]);
    bar.castShadow = true;
  }
  const spacer = metal(0x8f9bb0, .3, .7);
  for (const x of [-1.0, 1.0]) cylinderBetween(group, [x, -.72, .02], [x, -.72, .2], .03, spacer, 10);
}

function buildCards(group) {
  const stock = new THREE.MeshStandardMaterial({ map: artwork('RIGHT ADS', 'VISITING CARD', '#eef3ff', '#2f6bff'), roughness: .5, metalness: .04 });
  for (let i = 0; i < 5; i++) {
    const card = box(group, [1.5, .92, .016], stock, [0, -.3 + i * .018, .03 + i * .012]);
    card.rotation.z = (i % 2 ? 1 : -1) * .012;
  }
  const tray = box(group, [1.66, 1.08, .09], metal(0x1f2937, .55, .2), [0, -.26, -.05]);
  tray.castShadow = true;
}

function buildLetterhead(group) {
  const paper = new THREE.MeshStandardMaterial({ color: 0xf7f9ff, roughness: .82 });
  for (let i = 0; i < 7; i++) box(group, [1.28, 1.72, .012], paper, [0, -.14 + i * .016, .02 + i * .01]);
  const header = new THREE.Mesh(new THREE.PlaneGeometry(1.12, .34), new THREE.MeshBasicMaterial({ map: artwork('RIGHT ADS', 'LETTERHEAD', '#ffffff', '#2f6bff') }));
  header.position.set(0, .52, .11);
  group.add(header);
  const lines = new THREE.MeshBasicMaterial({ color: 0xb9c4d8 });
  for (let i = 0; i < 5; i++) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(.92 - i * .06, .022), lines);
    line.position.set(-.06, .18 - i * .16, .11);
    group.add(line);
  }
}

function buildMug(group) {
  const ceramic = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: .28, metalness: .06 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.52, .46, .86, 40), ceramic);
  body.position.y = -.06;
  body.castShadow = true;
  group.add(body);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.52, .035, 12, 40), ceramic);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = .37;
  group.add(rim);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.28, .06, 12, 32, Math.PI * 1.35), ceramic);
  handle.position.set(.55, -.04, 0);
  handle.rotation.z = -.5;
  handle.castShadow = true;
  group.add(handle);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(.62, .44), new THREE.MeshBasicMaterial({ map: artwork('RIGHT', 'ADS', '#ffffff', '#2f6bff'), transparent: true }));
  print.position.set(-.06, -.06, .485);
  group.add(print);
}

function buildPen(group) {
  const shell = new THREE.MeshStandardMaterial({ color: 0x1b2b4a, roughness: .3, metalness: .5 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.075, .06, 1.75, 24), shell);
  body.rotation.z = .32;
  body.castShadow = true;
  group.add(body);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.082, .082, .52, 24), metal(0xd8b64a, .28, .82));
  cap.rotation.z = .32;
  cap.position.set(.29, .52, 0);
  group.add(cap);
  const clip = box(group, [.03, .3, .05], metal(0xd8b64a, .3, .8), [.4, .62, 0]);
  clip.rotation.z = .32;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.06, .18, 18), metal(0xcfd8e6, .3, .6));
  tip.rotation.z = -.32 - Math.PI;
  tip.position.set(-.86, -.58, 0);
  group.add(tip);
}

function buildUmbrella(group) {
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.15, .62, 8, 1, true), new THREE.MeshStandardMaterial({ map: artwork('RIGHT ADS', 'IN EVERY RAIN', '#1a3a6b', '#ffc857'), side: THREE.DoubleSide, roughness: .55 }));
  canopy.position.y = .35;
  canopy.castShadow = true;
  group.add(canopy);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 2.2, 14), metal(0xb9c4d6, .3, .8));
  group.add(shaft);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.16, .035, 10, 26, Math.PI), metal(0x8a5a2b, .55, .1));
  handle.rotation.z = Math.PI / 2;
  handle.position.set(.16, -1.05, 0);
  group.add(handle);
  for (let i = 0; i < 8; i++) {
    const rib = cylinderBetween(group, [0, .35, 0], [Math.cos(i * Math.PI / 4) * 1.14, .04, Math.sin(i * Math.PI / 4) * 1.14], .012, metal(0x9aa6b8, .4, .6), 8);
    rib.castShadow = false;
  }
}

function buildBag(group) {
  const cloth = new THREE.MeshStandardMaterial({ color: 0xf0e9dc, roughness: .88 });
  box(group, [1.35, 1.45, .38], cloth);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(1.05, .95), new THREE.MeshBasicMaterial({ map: artwork('RIGHT', 'ADS', '#f0e9dc', '#23426f') }));
  print.position.z = .2;
  group.add(print);
  const strap = new THREE.MeshStandardMaterial({ color: 0xc9b48c, roughness: .8 });
  for (const x of [-.3, .3]) {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.3, .045, 10, 26, Math.PI), strap);
    handle.position.set(x, .78, 0);
    group.add(handle);
  }
}

function buildStandee(group) {
  const texture = artwork('STANDEE', 'PULL UP BANNER', '#12203a', '#ffc857');
  makePanel(group, 1.5, 2.35, texture);
  const frame = metal(0x8d99ab, .35, .65);
  cylinderBetween(group, [-.62, -1.2, .02], [-.6, -2.05, -.55], .03, frame, 12);
  cylinderBetween(group, [.62, -1.2, .02], [.6, -2.05, -.55], .03, frame, 12);
  cylinderBetween(group, [-.72, -2.05, -.55], [.72, -2.05, -.55], .03, frame, 12);
  box(group, [1.5, .05, .16], metal(0x3a4557, .5, .3), [0, -2.02, -.4]);
}

function buildFlag(group) {
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 2.9, 14), metal(0xa9b5c6, .3, .8));
  pole.position.y = -.1;
  group.add(pole);
  const geometry = new THREE.PlaneGeometry(1.5, .95, 22, 8);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    position.setZ(i, Math.sin((x + .75) * 3.1) * .16);
  }
  geometry.computeVertexNormals();
  const flag = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: artwork('RIGHT ADS', 'YOUR EVENT', '#1d3a6e', '#ffc857'), side: THREE.DoubleSide, roughness: .7 }));
  flag.position.set(.78, .92, 0);
  group.add(flag);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.3, .34, .12, 20), metal(0x2b3648, .55, .3));
  base.position.y = -1.55;
  group.add(base);
}

function buildBackdrop(group) {
  const cloth = new THREE.MeshStandardMaterial({ map: artwork('WELCOME', 'TO THE EVENT', '#1b2b52', '#ffd166'), side: THREE.DoubleSide, roughness: .8 });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.75), cloth);
  panel.position.set(0, .45, 0);
  group.add(panel);
  const frame = metal(0x9aa6b8, .35, .7);
  for (const x of [-1.38, 1.38]) cylinderBetween(group, [x, -.42, -.03], [x, 1.35, -.03], .035, frame, 12);
  cylinderBetween(group, [-1.42, 1.35, -.03], [1.42, 1.35, -.03], .035, frame, 12);
  for (const x of [-1.1, 1.1]) cylinderBetween(group, [x, -.42, -.03], [x * 1.25, -1.9, .5], .03, frame, 12);
  box(group, [.16, .05, 1.0], metal(0x2f3a4d, .55, .3), [0, -1.9, .2]);
}

const modelBuilders = {
  blacklight: buildBlacklight, hoarding: buildHoarding, auto: buildAuto,
  vehicle: buildVehicle, mural: buildMural,
  flex: buildFlex, flute: buildFluteBoard, oneway: buildOneWay, glow: buildGlow,
  acrylic: buildAcrylic, wall: buildWallSticker,
  id: buildIdCard, file: buildFile, label: buildBookLabel, cards: buildCards, letterhead: buildLetterhead,
  offset: buildOffset, brochure: buildBrochure, pamphlet: buildPamphlet, calendar: buildCalendar, billbook: buildBillBook,
  mug: buildMug, pen: buildPen, keychain: buildKeychain, umbrella: buildUmbrella, bag: buildBag,
  standee: buildStandee, flag: buildFlag, backdrop: buildBackdrop
};

export async function mountProductViewer(root) {
  if (!root) return;
  const loading = root.querySelector('.viewer-loading');
  const fallback = root.querySelector('.viewer-fallback');
  const picker = document.querySelector('#product-select');
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c1629');
    scene.fog = new THREE.Fog('#0c1629', 6, 13);
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
    camera.position.set(0, .1, 5.8);
    const renderer = new THREE.WebGLRenderer({ alpha: false, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.6 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    root.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdaf3ff, 0x19243b, 2.1));
    const key = new THREE.DirectionalLight(0xffe2ad, 3.3);
    key.position.set(-3, 5, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.PointLight(0x62e6ff, 16, 9);
    rim.position.set(3, 1.4, -1.8);
    scene.add(rim);
    const amberFill = new THREE.PointLight(0xffb94d, 9, 8);
    amberFill.position.set(-3, -1, 3);
    scene.add(amberFill);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: 0x111a2d, roughness: .82, metalness: .1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2.19;
    ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(20, 32, 0x28617a, 0x1a3049);
    grid.position.y = -2.17;
    scene.add(grid);

    const product = new THREE.Group();
    scene.add(product);
    let activeProduct = picker.value || 'blacklight';
    let targetX = -.08;
    let targetY = -.24;
    let rotationX = targetX;
    let rotationY = targetY;
    let scale = 1;
    let targetScale = 1;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function selectProduct(kind) {
      const selected = allProducts.find(item => item.id === kind);
      if (!selected) return;
      activeProduct = kind;
      while (product.children.length) {
        const item = product.children[0];
        product.remove(item);
        item.traverse?.(node => {
          node.geometry?.dispose?.();
          if (Array.isArray(node.material)) node.material.forEach(material => { material.map?.dispose?.(); material.dispose?.(); });
          else { node.material?.map?.dispose?.(); node.material?.dispose?.(); }
        });
      }
      modelBuilders[selected.model]?.(product);
      const fitScale = ['keychain', 'id', 'label', 'cards', 'letterhead', 'mug', 'pen', 'umbrella'].includes(selected.model) ? .9 : 1;
      product.scale.setScalar(fitScale);
    }
    picker.addEventListener('change', event => selectProduct(event.target.value));
    selectProduct(activeProduct);

    const resize = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(root);
    resize();

    renderer.domElement.addEventListener('pointerdown', event => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    });
    renderer.domElement.addEventListener('pointermove', event => {
      if (!dragging) return;
      targetY += (event.clientX - lastX) * .008;
      targetX += (event.clientY - lastY) * .006;
      targetX = Math.max(-.65, Math.min(.65, targetX));
      lastX = event.clientX;
      lastY = event.clientY;
    });
    const release = () => { dragging = false; };
    renderer.domElement.addEventListener('pointerup', release);
    renderer.domElement.addEventListener('pointercancel', release);
    renderer.domElement.addEventListener('wheel', event => {
      event.preventDefault();
      targetScale = Math.max(.72, Math.min(1.48, targetScale - event.deltaY * .001));
    }, { passive: false });
    renderer.domElement.addEventListener('dblclick', () => { targetX = -.08; targetY = -.24; targetScale = 1; });

    let frame = 0;
    let onScreen = true;
    const fitFor = () => ['keychain', 'id', 'label', 'cards', 'letterhead', 'mug', 'pen', 'umbrella'].includes(allProducts.find(item => item.id === activeProduct)?.model) ? .9 : 1;
    function draw() {
      if (!dragging) targetY += .0013;
      rotationX += (targetX - rotationX) * .08;
      rotationY += (targetY - rotationY) * .08;
      scale += (targetScale - scale) * .08;
      product.rotation.x = rotationX;
      product.rotation.y = rotationY;
      product.scale.setScalar(scale * fitFor());
      renderer.render(scene, camera);
    }
    function animate() {
      frame = 0;
      if (!onScreen || document.hidden) return;
      draw();
      frame = requestAnimationFrame(animate);
    }
    function wake() {
      if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(animate);
    }
    draw();
    new IntersectionObserver(entries => {
      onScreen = entries[0]?.isIntersecting ?? true;
      wake();
    }, { threshold: 0 }).observe(root);
    document.addEventListener('visibilitychange', wake);
    loading?.classList.add('hidden');
    fallback?.classList.add('hidden');
    return () => { cancelAnimationFrame(frame); renderer.dispose(); };
  } catch (error) {
    console.warn('3D preview unavailable; showing the product fallback.', error);
    loading?.classList.add('hidden');
  }
}
