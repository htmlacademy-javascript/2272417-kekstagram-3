//Константы по ТЗ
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
const picturePreview = uploadForm.querySelector('.img-upload__preview img');
const slider = uploadForm.querySelector('.effect-level__slider');
const effectLevel = uploadForm.querySelector('.effect-level__value');
const effectLevelContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectsFieldset = uploadForm.querySelector('.img-upload__effects');

//Состояния
let currentEffect = 'none';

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
  slider.noUiSlider.updateOptions({
    range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
    start: EFFECTS.none.max,
    step: EFFECTS.none.step,
  });
};

const onRadioEffectChange = () => {
  currentEffect = uploadForm['effect'].value;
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

  effectsFieldset.addEventListener('change', onRadioEffectChange);

  slider.noUiSlider.on('update', () => {
    const value = slider.noUiSlider.get();
    effectLevel.value = value;
    applyEffect(value);
  });
};

export { initEffects, resetEffects };
