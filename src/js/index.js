import {
  addToShoppingList,
  setPriority,
  removeItem,
  addToCompletedList,
  clearCompleted,
  bootUp,
} from "./model";
import { renderCompletedList, renderShoppingList } from "./view";

const itemInput = document.querySelector("input[name='itemInput']");
const shoppingListDiv = document.querySelector(".shopping-list");
const completedDiv = document.querySelector(".completed");
const clearCompletedBtn = document.querySelector("#clear-completed");

itemInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    // Add to shopping list
    addToShoppingList(event.target.value);
    // Update the view
    renderShoppingList();
    this.value = "";
  }
});

shoppingListDiv.addEventListener("click", function (event) {
  // priority
  if (event.target.parentElement.classList.contains("priority-control")) {
    const priority = event.target.classList.value;
    const itemId =
      event.target.parentElement.parentElement.getAttribute("data-id");
    // console.log(itemId, priority);
    // Set priority
    setPriority(itemId, priority);
    // Render view
    renderShoppingList();
  }

  // Remove
  if (event.target.classList.contains("remove-btn")) {
    const itemId = event.target.parentElement.getAttribute("data-id");

    const confirm = window.confirm("Do you really want to delete this item?");
    // if the item is removed, update the view

    if (confirm) {
      removeItem(itemId);
      renderShoppingList();
    }
  }
});

shoppingListDiv.addEventListener("dragstart", function (event) {
  if (event.target.classList.contains("item")) {
    const getID = event.target.getAttribute("data-id");
    event.dataTransfer.setData("text/plain", getID);
  }
});

completedDiv.addEventListener("drop", function (event) {
  event.preventDefault();
  const itemID = event.dataTransfer.getData("text/plain");

  if (itemID) {
    // Add to completed list
    addToCompletedList(itemID);
    // Update shopping list
    renderShoppingList();
    // Update completed task list
    renderCompletedList();
  }
});

completedDiv.addEventListener("dragover", function (event) {
  event.preventDefault();
});

clearCompletedBtn.addEventListener("click", function (event) {
  event.preventDefault();
  clearCompleted();
  renderCompletedList();
});

// Imemediately Invoked Function Expression (IIFE)
(() => {
  bootUp();
  renderShoppingList();
  renderCompletedList();
})();
