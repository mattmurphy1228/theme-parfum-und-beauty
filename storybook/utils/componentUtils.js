export const createWrapper = ({
  classNames = [],
  children = [],
  tag = "div",
}) => {
  const wrapper = document.createElement(tag);
  wrapper.classList.add(...classNames);
  children.filter(Boolean).forEach((child) => wrapper.appendChild(child));
  return wrapper;
};

export const formatDateToISO = (dateString) => {
  const [day, month, year] = dateString.split(".");
  return `${year.trim()}-${month}-${day.trim()}`;
};
