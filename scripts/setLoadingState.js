import { loaderElement } from "./elements.js";
import setSearchResult from "./setSearchResult.js";

export default function (LoadingState) {
  loaderElement.classList.toggle("hidden", !LoadingState);
  LoadingState && setSearchResult(null);
}
