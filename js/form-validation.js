import { isEscapeKey } from './util.js';

//Константы по ТЗ
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAGS_MAX = 5;
const COMMENT_MAX_LENGTH = 140;

//Получает строку с хэштагами и превращает в массив
const getHashtags = (value) => {
  const trimmed = value.trim();
  return trimmed === '' ? [] : trimmed.split(/\s+/);
};

//Проверки для валидации через Pristine
const hasValidFormat = (value) => {
  const hashtags = getHashtags(value);
  return hashtags.every((hashtag) => HASHTAG_REGEX.test(hashtag));
};

const hasNoDuplicates = (value) => {
  const hashtags = getHashtags(value);
  const lowercase = hashtags.map((hashtag) => hashtag.toLowerCase());
  return new Set(lowercase).size === hashtags.length;
};

const hasMaxCount = (value) => {
  const hashtags = getHashtags(value);
  return hashtags.length <= HASHTAGS_MAX;
};

const hasMaxLength = (value) => value.length <= COMMENT_MAX_LENGTH;

//Инициализирует все проверки
const initValidation = (form) => {
  const hashtagsText = form.querySelector('.text__hashtags');
  const descriptionText = form.querySelector('.text__description');

  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__field-wrapper--error'
  });

  pristine.addValidator(hashtagsText, hasValidFormat, 'Хэштег должен начинаться с # и не содержать пробелов, спецсимволов, эмодзи, знаков пунктуации');
  pristine.addValidator(hashtagsText, hasNoDuplicates, 'Хэштеги повторяются');
  pristine.addValidator(hashtagsText, hasMaxCount, 'Превышено количество хэштегов');
  pristine.addValidator(descriptionText, hasMaxLength, 'Длина комментария больше 140 символов');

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
