class Particula {
  constructor(_x, _y) {
    this.pos = createVector(_x, _y);

    this.vel = p5.Vector.random2D();
    this.vel.setMag(random(1, 5));

    this.tvida = int(random(40, 80));
    this.tvidaInicial = this.tvida;
    this.estaMuerta = false;

    this.diam = random(10, 30);
    this.gravedad = createVector(0, -0.2);
    this.nuevoColor = color(random(60, 200), random(0, 0), random(0, 0), 180);
  }

  update(_moviendose) {
    if (!this.estaMuerta) {
      if (_moviendose) {
        this.vel.add(this.gravedad);
      }
      this.vel.rotate(random(-0.3, 0.3));
      this.tvida--;

      this.pos.add(this.vel);
    }

    if (this.tvida <= 0 && !this.estaMuerta) {
      this.estaMuerta = true;
    }
  }

  display(_moviendose) {
    fill(this.nuevoColor);
    strokeWeight(2);
    stroke("#ffffffff");

    this.diamFinal = map(this.tvida, this.tvidaInicial, 0, this.diam, 0);
    if (_moviendose) {
      circle(this.pos.x, this.pos.y, this.diamFinal * 1.5);
    }
  }
}

//this.diamFinal = map(this.tvida, this.tvidaInicial, 0, 0, this.diam);
//this.pos.add(this.vel);

class Onda {
  constructor(_x, _y) {
    this.pos = createVector(_x, _y);
    this.radio = 0; // empieza pequeña
    this.alpha = 255; // opacidad inicial
    this.estaMuerta = false;
    this.velExp = 8; // velocidad de expansión
    this.desvanecer = 3; // velocidad de desvanecimiento
  }

  update(_moviendose2) {
    if (!this.estaMuerta && _moviendose2) {
      this.radio += this.velExp; // crece
      this.alpha -= this.desvanecer; // se desvanece
      if (this.alpha <= 0) {
        this.estaMuerta = true;
      }
    }
  }

  display(_moviendose2) {
    if (_moviendose2 && !this.estaMuerta) {
      noFill();
      stroke(0, 150, 255, this.alpha); // azul con transparencia
      strokeWeight(2);
      circle(this.pos.x, this.pos.y, this.radio);
    }
  }
}
