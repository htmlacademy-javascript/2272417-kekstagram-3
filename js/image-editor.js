//Константы по ТЗ
const SCALE_DEFAULT = 100;
const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;

const EFFECTS = {
  none: { filter: '', min: 0, max: 100, step: 1, unit: '' },
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

//Dom-элементы
const uploadForm = document.querySelector('.img-upload__form');

const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValueInput = uploadForm.querySelector('.scale__control--value');
const picturePreview = uploadForm.querySelector('.img-upload__preview img');

const slider = uploadForm.querySelector('.effect-level__slider');
const effectLevel = uploadForm.querySelector('.effect-level__value');
const effectLevelContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectRadios = uploadForm.querySelectorAll('.effects__radio');
const noneEffectRadio = uploadForm.querySelector('.effects__radio[value="none"]');

//Состояния
let scale = SCALE_DEFAULT;
let currentEffect = 'none';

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
  applyScale();
};

//Управление эффектами
const applyEffect = (value) => {
  const effect = EFFECTS[currentEffect];
  if (currentEffect === 'none') {
    picturePreview.style.filter = '';
    return;
  }
  picturePreview.style.filter = `${effect.filter}(${value}${effect.unit})`;
};

const resetEffects = () => {
  currentEffect = 'none';
  effectLevelContainer.classList.add('hidden');
  noneEffectRadio.checked = true;
  slider.noUiSlider.updateOptions({
    range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
    start: EFFECTS.none.max,
    step: EFFECTS.none.step,
  });
  picturePreview.style.filter = '';
  effectLevel.value = EFFECTS.none.max;
};

const onRadioEffectChange = (evt) => {
  currentEffect = evt.target.value;
  const effect = EFFECTS[currentEffect];

  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
  });

  effectLevelContainer.classList.toggle('hidden', currentEffect === 'none');
  applyEffect(effect.max);
  effectLevel.value = effect.max;
};

const initEffects = () => {
  effectLevelContainer.classList.add('hidden');

  noUiSlider.create(slider, {
    range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
    start: EFFECTS.none.max,
    step: EFFECTS.none.step,
    connect: 'lower',
  });

  effectRadios.forEach((radio) => {
    radio.addEventListener('change', onRadioEffectChange);
  });

  slider.noUiSlider.on('update', () => {
    const value = slider.noUiSlider.get();
    effectLevel.value = value;
    applyEffect(value);
  });
};

//Сброс настроек
const resetImageEditor = () => {
  resetScale();
  resetEffects();
};

export { initScale, initEffects, resetImageEditor };
