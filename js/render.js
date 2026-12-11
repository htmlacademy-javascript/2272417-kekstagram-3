
const pictureTemplate = document.querySelector('#picture').content;
const picturesContainer = document.querySelector('.pictures');

const createPicture = ({ url, description, likes, comments }) => {
  const picture = pictureTemplate.cloneNode(true);
  const img = picture.querySelector('.picture__img');
  img.src = url;
  img.alt = description;
  picture.querySelector('.picture__comments').textContent = comments.length;
  picture.querySelector('.picture__likes').textContent = likes;
  return picture;
};

const renderPictures = (photosData) => {
  const fragment = document.createDocumentFragment();
  photosData.forEach((photo) => fragment.appendChild(createPicture(photo)));
  picturesContainer.appendChild(fragment);
};

export { renderPictures };
