const ball = document.getElementById("ball");
  const gameArea = document.getElementById("gameArea");

  let posX = 10;
  let posY = 10;
  let velX = 3;
  let velY = 2;

  const ballWidth = ball.offsetWidth;
  const ballHeight = ball.offsetHeight;
  const areaWidth = gameArea.clientWidth;
  const areaHeight = gameArea.clientHeight;

  function animateBall() {
    posX += velX;
    posY += velY;

    if (posX <= 0 || posX + ballWidth >= areaWidth) {
      velX *= -1; // Reverse X direction
    }

    if (posY <= 0 || posY + ballHeight >= areaHeight) {
      velY *= -1; // Reverse Y direction
    }

    ball.style.left = posX + "px";
    ball.style.top = posY + "px";

    requestAnimationFrame(animateBall);
  }

  animateBall();