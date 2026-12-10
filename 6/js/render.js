
const pictureTemplate = document.querySelector('#picture').content;

const createPicture = ({ url, description, likes, comments }) => {
  const picture = pictureTemplate.cloneNode(true);
  picture.querySelector('.picture__img').src = url;
  picture.querySelector('.picture__img').alt = description;
  picture.querySelector('.picture__comments').textContent = comments.length;
  picture.querySelector('.picture__likes').textContent = likes;
  return picture;
};

const renderPictures = (photosData, container) => {
  const fragment = document.createDocumentFragment();
  photosData.forEach((photo) => fragment.appendChild(createPicture(photo)));
  container.appendChild(fragment);
};

export { renderPictures };
