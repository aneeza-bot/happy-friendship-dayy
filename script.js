function startWebsite() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").style.display = "block";
}

function openGift() {
  const box = document.getElementById("giftBox");
  const flowers = document.getElementById("bouquet");
  box.style.transform = "rotateX(180deg)";
  flowers.style.display = "block";
  flowers.style.top = "0%";
}
