import CONSTANTS from '../constants';

export const getAvatarSrc = (avatar) =>
  avatar && avatar !== 'anon.png'
    ? `${CONSTANTS.publicURL}${avatar}`
    : CONSTANTS.ANONYM_IMAGE_PATH;

export const handleAvatarError = (event) => {
  const image = event.currentTarget;
  if (image.dataset.avatarFallback === 'true') return;
  image.dataset.avatarFallback = 'true';
  image.src = CONSTANTS.ANONYM_IMAGE_PATH;
};

export const clearAvatarFallback = (event) => {
  delete event.currentTarget.dataset.avatarFallback;
};
