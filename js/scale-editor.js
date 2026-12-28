//Константы по ТЗ
const SCALE_DEFAULT = 100;
const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;

//Dom-элементы
const uploadForm = document.querySelector('.img-upload__form');
const picturePreview = uploadForm.querySelector('.img-upload__preview img');
const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValueInput = uploadForm.querySelector('.scale__control--value');

//Состояния
let scale = SCALE_DEFAULT;

//Управление масштабом
const applyScale = () => {
  picturePreview.style.transform = `scale(${scale / SCALE_DEFAULT})`;
  scaleValueInput.value = `${scale}%`;
};

const scaleImage = (delta) => {
  const nextScale = scale + SCALE_STEP * delta;
  if (nextScale < SCALE_MIN || nextScale > SCALE_MAX) {
    return;
  }
  scale = nextScale;
  applyScale();
};

const resetScale = () => {
  scale = SCALE_DEFAULT;
  applyScale();
};

const initScale = () => {
  scaleSmallerButton.addEventListener('click', () => scaleImage(-1));
  scaleBiggerButton.addEventListener('click', () => scaleImage(1));
};

export { initScale, resetScale };
