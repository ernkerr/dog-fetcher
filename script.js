const dogImg = document.getElementById("dog-image");
const clickHereBtn = document.getElementById("click-here");
clickHereBtn.addEventListener("click", fetchDog);

async function fetchDog() {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await response.json();
  dogImg.src = data.message;
  dogImg.style.display = "block";
}
