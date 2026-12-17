import { isEscapeKey } from './util.js';

//Константы по ТЗ
const AVATAR_WIDTH = 35;
const AVATAR_HEIGHT = 35;
const COMMENTS_PORTION = 5;

//Dom-элементы
const bigPicture = document.querySelector('.big-picture');
const bigPictureCloseButton = bigPicture.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigImg = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const shownCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCount = bigPicture.querySelector('.social__comment-total-count');

//Состояния
let renderedPhotos = []; //все отрисованные фотографии
let currentPhotoComments = []; //комментарии открытой фотографии
let shownComments = 0; //сколько комментариев подгружено в DOM и показано пользователю

//Создает DOM-элемент комментария из базы данных
const createComment = ({ avatar, name, message }) => {
  const li = document.createElement('li');
  li.className = 'social__comment';
  const img = document.createElement('img');
  img.className = 'social__picture';
  img.src = avatar;
  img.alt = `Аватар комментатора ${name}`;
  img.width = AVATAR_WIDTH;
  img.height = AVATAR_HEIGHT;
  const p = document.createElement('p');
  p.className = 'social__text';
  p.textContent = message;
  li.append(img, p);
  return li;
};

//Обновляет счетчик показанных комментариев и видимость кнопки "Загрузить еще"
const updateCommentsCounter = () => {
  shownCount.textContent = shownComments;
  if (shownComments >= currentPhotoComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

//Порционно отрисовывает комментарии
const renderCommentsByPortion = () => {
  const nextComments = currentPhotoComments.slice(shownComments, shownComments + COMMENTS_PORTION);
  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });
  commentsList.appendChild(fragment);

  shownComments += nextComments.length;
  updateCommentsCounter();
};

//Заполняет модальное окно большой фотографии данными
const createBigPicture = (photo) => {
  bigImg.src = photo.url;
  bigImg.alt = photo.description;
  caption.textContent = photo.description;
  likesCount.textContent = photo.likes;
  totalCount.textContent = photo.comments.length;
  currentPhotoComments = photo.comments;
  shownComments = 0;
  commentsList.textContent = '';
  renderCommentsByPortion();
};

//Открытие большой фотографии
const openBigPicture = () => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

//Закрытие большой фотографии
function closeBigPicture () {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

//Обработчик Esc
function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

//Обработчик кнопки-крестика "Закрыть"
const onCloseButtonClick = () => {
  closeBigPicture();
};

// Обработчик кнопки «Загрузить ещё»
const onCommentsLoaderClick = () => {
  renderCommentsByPortion();
};

// Обработчик клика по миниатюре
const onPictureClick = (evt) => {
  const picture = evt.target.closest('.picture');
  if (!picture) {
    return;
  }
  evt.preventDefault();
  const id = Number(picture.dataset.id);
  const foundPhoto = renderedPhotos.find((photo) => photo.id === id);
  createBigPicture(foundPhoto);
  openBigPicture();
};

//Сборка
const renderBigPicture = (photos, container) => {
  renderedPhotos = photos;
  container.addEventListener('click', onPictureClick);
  bigPictureCloseButton.addEventListener('click', onCloseButtonClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { renderBigPicture };
