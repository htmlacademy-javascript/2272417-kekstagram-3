import { renderPictures } from './render.js';
import { createPhotos, OBJECT_QNT } from './data.js';

const picturesContainer = document.querySelector('.pictures');

renderPictures(createPhotos(OBJECT_QNT), picturesContainer);
