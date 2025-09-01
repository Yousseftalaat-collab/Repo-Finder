/*
    [X] create function =>performsearch(searchterm,isUserSelected)
    [X] call performsearch inside button eventlistner

  performsearch Impelemtation:

    [X]*fetch data from url
    *if ok then show data in the page 
    *if not, show error message 

*/

import {
  searchInput,
  buttonElement,
  cardsElement,
  usersInputElement,
} from "./scripts/elements.js";

import performSearch from "./scripts/performSearch.js";

buttonElement.addEventListener("click", (e) => {
  e.preventDefault();
  performSearch(searchInput.value, usersInputElement.checked);
});
