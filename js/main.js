/* =========================================================
   OBTENCIÓN DE LOS ELEMENTOS <canvas> DESDE EL HTML
   Cada canvas servirá para un ejemplo distinto
   ========================================================= */
const canvasOOP = document.getElementById("canvasOOP");
const canvasRandom = document.getElementById("canvasRandom");
const canvasMultiple = document.getElementById("canvasMultiple");

/* =========================================================
   OBTENCIÓN DEL CONTEXTO DE DIBUJO 2D DE CADA CANVAS
   El contexto permite usar las funciones de dibujo
   ========================================================= */
const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

/* =========================================================
   DEFINICIÓN DEL TAMAÑO DE LOS CANVAS
   ========================================================= */
canvasOOP.height = 200;
canvasOOP.width = 300;
canvasRandom.height = 200;
canvasRandom.width = 300;
canvasMultiple.height = 200;
canvasMultiple.width = 300;

/* =========================================================
   COLOR DE FONDO PARA DISTINGUIR VISUALMENTE CADA CANVAS
   ========================================================= */
canvasOOP.style.background = "#ff8";
canvasRandom.style.background = "#e6f7f6";
canvasMultiple.style.background = "#fcfb97";

/* =========================================================
   DEFINICIÓN DE LA CLASE Circle (POO)
   Representa un círculo como un objeto reutilizable
   ========================================================= */
class Circle {
  /*
    Constructor: inicializa las propiedades del objeto
    x, y        -> posición del centro del círculo
    radius      -> radio del círculo
    color       -> color del borde
    text        -> texto que aparecerá dentro del círculo
    backcolor   -> color de relleno
    anchoLinea   -> grosor del circulo
  */
  constructor(x, y, radius, color, text, backcolor, anchoLinea) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
    this.anchoLinea = anchoLinea;
  }

  /*
    Método draw(context):
    Dibuja el círculo en el canvas utilizando el contexto recibido
  */
  draw(context) {
    // Inicia el trazo de una nueva figura
    context.beginPath();

    // Dibuja un círculo completo (0 a 2π radianes)
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);

    // Rellena el círculo con el color de fondo
    context.fillStyle = this.backcolor;
    context.fill();

    // Dibuja el borde del círculo
    context.lineWidth = this.anchoLinea;
    context.strokeStyle = this.color;
    context.stroke();

    // Configuración del texto centrado dentro del círculo
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";

    // Dibuja el texto en el centro del círculo
    context.fillText(this.text, this.posX, this.posY);

    // Finaliza el trazo
    context.closePath();

  }
}

/* =========================================================
   EJEMPLO 1: CÍRCULO CENTRADO (Uso básico de la clase)
   ========================================================= */
// Se crea un círculo en el centro exacto del canvasOOP
let miCirculo = new Circle(
  canvasOOP.width / 2,
  canvasOOP.height / 2,
  50,
  "rgb(52, 191, 10)",
  "JUAN",
  "rgb(191, 10, 158)",
  3
);

// Se dibuja el círculo en el primer canvas
miCirculo.draw(ctx);


/* =========================================================
   EJEMPLO 2: CÍRCULO CON POSICIÓN Y TAMAÑO ALEATORIO
   ========================================================= */
   // Generación de valores aleatorios dentro del tamaño del canvas
let randomRadius = Math.floor(Math.random() * 70 + 30);
// Fórmula corregida: asegura que el círculo quede dentro
let randomX = Math.random() * (canvasRandom.width - 2 * randomRadius) + randomRadius;
let randomY = Math.random() * (canvasRandom.height - 2 * randomRadius) + randomRadius;

let miCirculoRandom = new Circle(
  randomX,
  randomY,
  randomRadius,
  "rgb(173, 18, 93)",           
  "JUAN",    
  "rgb(83, 186, 52)",
  1
);
miCirculoRandom.draw(ctxRandom);

/* =========================================================
   EJEMPLO 3: MÚLTIPLES CÍRCULOS USANDO UN ARREGLO Y CICLO
   ========================================================= */
let arrayCircle = [];
for (let i = 0; i < 5; i++) {
  let randomRadius = Math.floor(Math.random() * 10 + 20); // Radio entre 20 y 30

  // Fórmula corregida para evitar que se salga del canvas
  let randomX = Math.random() * (canvasMultiple.width - 2 * randomRadius) + randomRadius;
  let randomY = Math.random() * (canvasMultiple.height - 2 * randomRadius) + randomRadius;

  // Creación del objeto Circle
  let miCirculoMultiple = new Circle(
    randomX,
    randomY,
    randomRadius,
    "#1bd8a6",
    i + 1,
    "#86d21c",
    1 
  );

  // Se guarda el objeto en el arreglo
  arrayCircle.push(miCirculoMultiple);
  // Se dibuja el círculo en el tercer canvas
  arrayCircle[i].draw(ctxMultiple);
}