const SimpleImage = ({ src, classNames }) => {
  const img = document.createElement("img");
  img.classList.add(classNames);

  img.src = src;

  return img;
};

export default SimpleImage;
