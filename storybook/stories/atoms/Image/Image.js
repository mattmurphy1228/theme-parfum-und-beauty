export const createImage = ({
  srcDesktop,
  srcTablet = null,
  srcMobile = null,
  altText = "",
  className = "",
}) => {
  const picture = document.createElement("picture");

  if (srcMobile) {
    const sourceMobile = document.createElement("source");
    sourceMobile.srcset = srcMobile;
    sourceMobile.media = "(max-width: 600px)";
    picture.appendChild(sourceMobile);
  }

  if (srcTablet) {
    const sourceTablet = document.createElement("source");
    sourceTablet.srcset = srcTablet;
    sourceTablet.media = "(min-width: 601px) and (max-width: 1024px)";
    picture.appendChild(sourceTablet);
  }

  const img = document.createElement("img");
  img.src = srcDesktop;
  img.alt = altText;
  if (className) img.classList.add(className);

  picture.appendChild(img);

  return picture;
};
