let isPixelCoupleTime = false;
let isCoupleImageInTimeOut = false;

function updateCoupleImage() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const mirroredMinutes = minutes.split('').reverse().join('');

  if (hours === minutes || hours === mirroredMinutes) {
    const coupleImg = document.getElementById('couple-img');
    if (coupleImg) {
      coupleImg.src = 'img/pixel-couple-time.png';
      isPixelCoupleTime = true;
    }
  }
}

updateCoupleImage();

function onCoupleImageClick() {
  if (isCoupleImageInTimeOut || isPixelCoupleTime)
    return;
  isCoupleImageInTimeOut = true;

  const img = document.getElementById('couple-img');
  const imagemOriginal = img.src;
  const imagemNova = 'img/pixel-couple-2.png';

  img.src = imagemNova;
  setTimeout(() => {
    img.src = imagemOriginal;
    isCoupleImageInTimeOut = false;
  }, 2000);
}

