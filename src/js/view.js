import Item from "./item";
import { getShoppingList, getCompletedList } from "./model";
const shoppingListDiv = document.querySelector(".shopping-list");
const completedDiv = document.querySelector(".completed");

// Getter
export const renderShoppingList = () => {
  const domNodes = getShoppingList().map(({ item, priority, id }) => {
    return Item(item, priority, id);
  });

  shoppingListDiv.innerHTML = domNodes.join("");
};

export const renderCompletedList = () => {
  const domNodes = getCompletedList().map(({ item, priority, id }) => {
    return Item(item, priority, id);
  });

  completedDiv.innerHTML = domNodes.join("");
};
