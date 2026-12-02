const squareBody = document.querySelector(".square-body");
const originalBlocks = Array.from(squareBody.querySelectorAll(".block"));
const resetBtn = document.querySelector(".btn-reset");
const directions = {
  left: -1,
  right: 1,
  top: -5,
  bottom: 5,
};

squareBody.addEventListener("click", (e) => {
  if (!e.target.closest(".arrow")) return;

  const blocks = Array.from(squareBody.querySelectorAll(".block"));
  const currentBlock = e.target.closest(".block");
  const currentIndex = blocks.indexOf(currentBlock);
  const directionArrow = directions[e.target.closest(".arrow").classList[1]];
  const targetIndex = currentIndex + directionArrow;

  if (targetIndex < 0 || targetIndex >= blocks.length) return;

  const targetBlock = blocks[targetIndex];
  blocks[targetIndex] = currentBlock;
  blocks[currentIndex] = targetBlock;

  blocks.forEach((block) => squareBody.append(block));
});

resetBtn.addEventListener("click", () => {
  originalBlocks.forEach((block) => squareBody.append(block));
});
