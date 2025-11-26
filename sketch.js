let particulas = [];
let ondas = [];
let moviendose = false;
let moviendose2 = false;
let stopTimer;

function setup() {
  angleMode(DEGREES);
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(20, 0, 40);

  if (moviendose) {
    for (let i = 0; i < particulas.length - 1; i++) {
      noFill();
      stroke(150, 50);
      line(
        particulas[i].pos.x,
        particulas[i].pos.y,
        particulas[i + 1].pos.x,
        particulas[i + 1].pos.y
      );
    }
  }

  // Actualizar partículas
  for (let i = particulas.length - 1; i >= 0; i--) {
    let p = particulas[i];
    p.update(moviendose);
    p.display(moviendose);
    if (p.estaMuerta) {
      particulas.splice(i, 1);
    }
  }

  // Actualizar ondas
  for (let i = ondas.length - 1; i >= 0; i--) {
    let o = ondas[i];
    o.update(moviendose2);
    o.display(moviendose2);
    if (o.estaMuerta) {
      ondas.splice(i, 1);
    }
  }

  // Crear nuevas entidades según estado
  if (moviendose) {
    particulas.push(new Particula(mouseX, mouseY));
  } else if (moviendose2) {
    // 👉 Crear ondas de manera continua y simultánea
    if (frameCount % 15 === 0) {
      // cada 15 frames
      ondas.push(new Onda(mouseX, mouseY)); // primera onda
      ondas.push(new Onda(mouseX, mouseY)); // segunda onda simultánea
    }
  }
}

function mouseMoved() {
  moviendose = true;
  moviendose2 = false;

  clearTimeout(stopTimer);
  stopTimer = setTimeout(() => {
    moviendose = false;
    moviendose2 = true;
  }, 600);
}
