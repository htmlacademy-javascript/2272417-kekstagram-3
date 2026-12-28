import { isEscapeKey } from './util.js';

//Константы по ТЗ
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAGS_MAX = 5;
const COMMENT_MAX_LENGTH = 140;

// Состояния
let hashtagErrorMessage = '';

//Получает строку с хэштагами и превращает в массив
const getHashtags = (value) => {
  const trimmed = value.trim();
  return trimmed === '' ? [] : trimmed.split(/\s+/);
};

const checkHashtags = (value) => {
  const hashtags = getHashtags(value);
  hashtagErrorMessage = '';

  if (hashtags.length === 0) {
    return true;
  }

  if (!hashtags.every((hashtag) => HASHTAG_REGEX.test(hashtag))) {
    hashtagErrorMessage = 'Хэштег должен начинаться с #, не содержать пробелов, спецсимволов, эмодзи, знаков пунктуации';
    return false;
  }

  const lowercase = hashtags.map((hashtag) => hashtag.toLowerCase());
  if (new Set(lowercase).size !== hashtags.length) {
    hashtagErrorMessage = 'Хэштеги повторяются';
    return false;
  }

  if (hashtags.length > HASHTAGS_MAX) {
    hashtagErrorMessage = 'Превышено количество хэштегов';
    return false;
  }
  return true;
};


const checkMaxLength = (value) => value.length <= COMMENT_MAX_LENGTH;

//Инициализирует все проверки
const initValidation = (form) => {
  const hashtagsText = form.querySelector('.text__hashtags');
  const descriptionText = form.querySelector('.text__description');

  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__field-wrapper--error'
  });
  pristine.addValidator(hashtagsText, checkHashtags, () => hashtagErrorMessage);
  pristine.addValidator(descriptionText, checkMaxLength, 'Длина комментария больше 140 символов');

  [hashtagsText, descriptionText].forEach((field) => {
    field.addEventListener('keydown', (evt) => {
      if (isEscapeKey(evt)) {
        evt.stopPropagation();
      }
    });
  });

  return pristine;
};

export { initValidation };
