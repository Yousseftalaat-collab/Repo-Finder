import { cardsElement } from "./elements.js";

const setSearchResult = (data) => {
  let result = "";

  if (data?.length === 0) {
    result = "<p>No Results Found.</p>";
  } else if (data === null) {
    result = "";
  } else if (data?.length) {
    data.map((item) => {
      result += `
        <a 
          href="${item.html_url}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="card-link"
        >
          <article class="card">
            <img class="img" loading="lazy" src="${item.avatar_url}" alt="${item.login}" />
            <h2 class="name">${item.login}</h2>
          </article>
        </a>
      `;
    });
  }

  cardsElement.innerHTML = result;
};

export default setSearchResult;
