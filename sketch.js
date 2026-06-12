

function setup() {
  createCanvas(700, 500);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(230, 245, 220);

  // Livro
  fill(255);
  stroke(120);
  rect(100, 50, 500, 400, 15);

  fill(0);
  noStroke();

  if (pagina === 0) {
    textSize(32);
    text("📖 O LIVRINHO DA ERVA-MATE", width / 2, 140);

    textSize(20);
    text(
      "Clique para passar as páginas",
      width / 2,
      250
    );

    textSize(80);
    text("🧉", width / 2, 340);
  }

  if (pagina === 1) {
    textSize(28);
    text("Origem", width / 2, 100);

    textSize(18);
    text(
      "A erva-mate é uma planta nativa\n" +
      "da América do Sul e faz parte\n" +
      "da cultura de vários povos.",
      width / 2,
      220
    );
  }

  if (pagina === 2) {
    textSize(28);
    text("Benefícios", width / 2, 100);

    textSize(18);
    text(
      "• Possui antioxidantes\n" +
      "• Contém cafeína natural\n" +
      "• É apreciada em bebidas\n" +
      "  como chimarrão e tereré",
      width / 2,
      220
    );
  }

  if (pagina === 3) {
    textSize(28);
    text("Curiosidade", width / 2, 100);

    textSize(18);
    text(
      "O Brasil é um dos maiores\n" +
      "produtores de erva-mate,\n" +
      "principalmente na região Sul.",
      width / 2,
      220
    );

    textSize(70);
    text("🌿", width / 2, 330);
  }

  if (pagina === 4) {
    textSize(30);
    text("Fim!", width / 2, 150);

    textSize(20);
    text(
      "Obrigado por ler o livrinho\nsobre a erva-mate!",
      width / 2,
      250
    );

    textSize(80);
    text("🧉🌿", width / 2, 350);
  }

  // Número da página
  textSize(14);
  fill(80);
  text("Página " + (pagina + 1) + "/5", width / 2, 430);
}

function mousePressed() {
  pagina++;

  if (pagina > 4) {
    pagina = 0;
  }
}
