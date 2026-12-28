import { isEscapeKey } from './util.js';
import { initValidation } from './form-validation.js';
import { initEffects, resetEffects } from './effects-editor.js';
import { initScale, resetScale } from './scale-editor.js';


//Dom-элементы
const uploadForm = document.querySelector('.img-upload__form');
const pictureUploadInput = uploadForm.querySelector('.img-upload__input');
const uploadPictureModal = uploadForm.querySelector('.img-upload__overlay');
const editPictureModalCloseButton = uploadForm.querySelector('.img-upload__cancel');
const picturePreview = uploadForm.querySelector('.img-upload__preview img');

//Состояния
let currentPreviewUrl = null; //иницилизирует превью для загруженного изображения
let pristine = null; //создает объект pristine для валидации
const defaultPreviewSrc = picturePreview.src; //хранит образец фотографии (первоначальный шаблон)

//Открытие окна загрузки изображения
const openUploadPictureModal = () => {
  uploadPictureModal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

//Закрытие окна загрузки изображения
function closeUploadPictureModal () {
  uploadPictureModal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
  uploadForm.reset();
  resetEffects();
  resetScale();
  picturePreview.src = defaultPreviewSrc;
  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = null;
  }
}

//Обработчик Esc
function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    closeUploadPictureModal();
  }
}

//Обработчик кнопки "Опубликовать"
const onFormSubmit = (evt) => {
  const isValid = pristine.validate();
  if (!isValid) {
    evt.preventDefault();
  }
};

//Обработчик кнопки загрузки изображения
const onPictureUploadInputChange = (evt) => {
  const file = evt.target.files[0];
  if (file) {
    if (currentPreviewUrl) {
      URL.revokeObjectURL(currentPreviewUrl);
    }
    currentPreviewUrl = URL.createObjectURL(file);
    picturePreview.src = currentPreviewUrl;
  }
  openUploadPictureModal();
};

//Обработчик кнопки-крестика "Закрыть"
const onCloseButtonClick = () => {
  closeUploadPictureModal();
};

//Инициализация работы модального окна загрузки изображений
const initUploadImg = () => {
  pictureUploadInput.addEventListener('change', onPictureUploadInputChange);
  editPictureModalCloseButton.addEventListener('click', onCloseButtonClick);
  initScale();
  initEffects();
  pristine = initValidation(uploadForm);
  uploadForm.addEventListener('submit', onFormSubmit);
};

export { initUploadImg };
