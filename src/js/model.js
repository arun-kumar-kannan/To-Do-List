import { saveToStore, getFromStore } from "./storage";

let shoppingList = [];
let completedList = [];

//  Setter for Shopping List

export const addToShoppingList = (item) => {
  const itemId = `${parseInt(
    Math.random() * 100000000
  )}-${new Date().getTime()}`;

  shoppingList.push({
    id: itemId,
    item,
    priority: "normal",
  });

  saveToStore({
    shoppingList,
    completedList,
  });
};

// Getter For Shopping List

export const getShoppingList = () => shoppingList;

//Setter For Priority control

export const setPriority = (itemId, priority) => {
  shoppingList = shoppingList.map((item) => {
    if (item.id === itemId) {
      return {
        ...item,
        priority,
      };
    }

    return item;
  });

  saveToStore({
    shoppingList,
    completedList,
  });
};
// Remove
export const removeItem = (itemId) => {
  shoppingList = shoppingList.filter(({ id }) => id !== itemId);

  saveToStore({
    shoppingList,
    completedList,
  });
};

// Setter
export const addToCompletedList = (itemId) => {
  const getItem = shoppingList.find(({ id }) => id === itemId);
  shoppingList = shoppingList.filter(({ id }) => id !== itemId);
  completedList = [getItem, ...completedList];

  saveToStore({
    shoppingList,
    completedList,
  });
};
// Getter
export const getCompletedList = () => completedList;

export const clearCompleted = () => {
  completedList = [];
  saveToStore({
    shoppingList,
    completedList,
  });
};

export const bootUp = () => {
  const { active, completed } = getFromStore();
  shoppingList = active;
  completedList = completed;
};
