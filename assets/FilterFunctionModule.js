(() => {
  function getAllLinks(filterCollection) {
    let links = [];
    filterCollection
      .querySelectorAll("filter-search-custom")
      .forEach((filter) => {
        links = links.concat(filter.getFilterURLs());
      });
    return links;
  }

  function updateURL(filterCollection) {
    const links = getAllLinks(filterCollection);
    let newURL = window.location.href;
    if (newURL.indexOf("?") !== -1) {
      newURL = newURL.slice(0, newURL.indexOf("?"));
    }

    const addOn = `?${links.join("&")}`;

    newURL = `${newURL}${addOn}`;

    window.history.replaceState({ path: newURL }, "", newURL);
    return addOn;
  }

  function updateCollection(filterCollection) {
    const toFetch = updateURL(filterCollection);
    fetch(`${window.location.pathname}/${toFetch}&section_id=collection-grid`)
      .then((response) => response.text())
      .then((responseText) => {
        const html = new DOMParser().parseFromString(responseText, "text/html");
        const selectors = [".collection-grid", ".collection-display__amount"];
        selectors.forEach((selector) => {
          const targetElement = document.querySelector(selector);
          const sourceElement = html.querySelector(selector);
          if (targetElement && sourceElement) {
            targetElement.replaceWith(sourceElement);
          }
        });
      })
      .catch(() => {});
  }

  document
    .querySelector(".collection-display")
    .addEventListener("filterUpdate", (e) => {
      updateCollection(e.detail.closest(".filter-collection"));
    });
})();
