// const bird = document.getElementById("bird");
// const obstacle = document.getElementById("obstacle");
// const game = document.getElementById("game");

// let birdY = 200;
// let gravity = 2;
// let isGameOver = false;
// let obstacleX = game.offsetWidth;

// function update() {
//   if (isGameOver) return;

//   // Qush pastga tushadi
//   birdY += gravity;
//   bird.style.top = birdY + "px";

//   // To‘siq harakatlanadi
//   obstacleX -= 3;
//   if (obstacleX < -60) {
//     obstacleX = game.offsetWidth;
//     obstacle.style.height = Math.floor(Math.random() * 200) + 100 + "px";
//   }
//   obstacle.style.left = obstacleX + "px"; // MUHIM O‘ZGARTIRISH

//   // To‘qnashuv tekshirish
//   if (
//     birdY + bird.offsetHeight > game.offsetHeight ||
//     birdY < 0 ||
//     (obstacleX < 90 &&
//       obstacleX + obstacle.offsetWidth > 50 &&
//       birdY + bird.offsetHeight > game.offsetHeight - obstacle.offsetHeight)
//   ) {
//     alert("Game Over! 😢 Qaytadan urinib ko‘r!");
//     isGameOver = true;
//     location.reload();
//   }

//   requestAnimationFrame(update);
// }

// // Tugmalar bosilganda qushni boshqarish
// document.addEventListener("keydown", (e) => {
//   if (e.key === "ArrowUp") {
//     birdY -= 40; // tepaga uchadi
//   } else if (e.key === "ArrowDown") {
//     birdY += 40; // pastga tushadi
//   }
// });

// update();
