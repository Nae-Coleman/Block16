/**
 * @typedef Item
 * @property {number} id - this item's ID
 * @property {string} name - name of this item
 * @property {number} price - price of this item
 * @property {string} category - the food group this item belongs to
 * @property {number} quantity - number of this item in inventory
 */

/** @type {Item[]} */
const inventory = [
  { id: 1, name: "apple", price: 1.75, category: "fruit", quantity: 100 },
  { id: 2, name: "banana", price: 0.25, category: "fruit", quantity: 137 },
  { id: 3, name: "orange", price: 1.0, category: "fruit", quantity: 10 },
  { id: 4, name: "broccoli", price: 3.0, category: "vegetable", quantity: 67 },
  { id: 5, name: "carrots", price: 2.25, category: "vegetable", quantity: 94 },
  { id: 6, name: "milk", price: 5.75, category: "dairy", quantity: 90 },
  { id: 7, name: "cheddar", price: 4.0, category: "dairy", quantity: 63 },
  { id: 8, name: "sourdough", price: 5.5, category: "grains", quantity: 81 },
];

// === Complete the functions below! ===

/**
 * Prints out the name of each item in the given array.
 * @param {Item[]} items - array of items
 */

// TODO: use `forEach`

function logNames(items) {
  items.forEach((item) => console.log(item.name));
}
//1st create a function named logNames
//(items) is a parameter in the function that we will give it
//some data which will be an array

//2nd for the items we gotta loop it for the arrays using the
//forEach method on the items.
// this part (item) => console.log(item.name) is a tiny function
//AKA arrow function. It take a item and print its name to the console
//

/**
 * @param {Item[]} items - array of items
 * @returns {string[]} an array of item names in all uppercase
 */

// TODO: use `map`

function getUppercaseNames(items) {
  return items.map((item) => item.name.toUpperCase());
}
//1st defining a function name getUppercaseNames
//and we expecting to get a array list of items (items)

//2nd we are returning a new array with the uppecase names
//items.map means its going thru every element in the array
//and running a function for each element and returns the array
//with the new results. This is using the arrow method
// THINK OF .map() AS IT IS TAKING THE LIST, TRANSFORM EVERYTHING
//INSIDE IT AND BRING BACK THE NEW LIST

//item.name.toUpperCase means== item represents one object in array
//item.name.toUppercase means== item.name gets the value of the name
//item.name.toUppercase means== .toUppercase makes the word Upper case

/**
 * @param {Item[]} items - array of items
 * @param {number} id - id of the item to find
 * @returns {Item} - the item in `items` with the given `id`
 */

// TODO: use `find`

function getItemById(items, id) {
  return items.find((item) => item.id === id);
}
//1st define function name getItemById with (the array and the number value)

//2nd return line means (items.find) is going to search thru the array and
//return the first thing that matches the condition
//(item) before => means one element in the array
//item.id looks for the id of the object
//==id checks and see if the id is equal to the one we searching for

/**
 * @param {Item[]} items - array of items
 * @param {string} name - name of the item to find
 * @returns {number} the price of the item named `name` if found
 */

// TODO: use a loop!

function getItemPriceByName(items, name) {
  for (const item of items) {
    if (item.name === name) {
      return item.price;
    }
  }
}
//1st name the functions getItemPriceByName with the parameters
//items (array) and name (string)

//for loop goes thru each object inside the array (items) and call it item
//item.name === name means to check if the name matches we passed in the function
//return item.price is returning the price of the item that matches your name from the function

/**
 * @param {Item[]} items - array of items
 * @param {string} category
 * @returns {Item[]} array of items that belong to the given `category`
 */

// TODO: use `filter`

function getItemsByCategory(items, category) {
  return items.filter((item) => item.category === category);
}
//1st define the function with the name of getItemsByCategory
//with the parameter items and category which is the array (list of objects)
//and catorgery (string)

//2nd returing items.filter is looping thru every object in the array
//and returning the catorgory that matches the one we want in a new array

/**
 * @param {Item[]} items - array of items
 * @returns {number} the total quantity of all items
 */

// TODO: use `reduce`

function countItems(items) {
  return items.reduce((total, item) => total + item.quantity, 0);
}
//1st define the functionwhich will be countItems and the parameter is the items
//that is array of objects which has the quantity
//2nd return the counts of the items with the .reduce which this array method
//that combines all the single value.
//It takes two arguments a function that runs on every element and a starting value.

//Callback function (total,item) => total + item.quantity
//item represent each element in the items array
//the the total keeps track of the running total as .reduce does thru the array

//The o at the end means start counting from zero before adding any quantities

/**
 * @param {Item[]} items - array of items
 * @returns {number} the cost of all given items
 */

// TODO: use `reduce`

function getTotalPrice(items) {
  return items.reduce((total, item) => total + item.quantity * item.price, 0);
}
//This is calculating the total cost of the of all items in an array
//Each item has quantityand price
//then the function multiply the quantity and price to get the total price
//the number 0 is the starting value

// === READ BUT DO NOT CHANGE THE CODE BELOW ===

console.log("Welcome! We carry the following items:");
logNames(inventory);

console.log("Here are the names again in all uppercase:");
console.log(getUppercaseNames(inventory));

console.log(`In total, we have ${countItems(inventory)} items in stock.`);

const totalCost = getTotalPrice(inventory);
console.log(
  `It would cost $${totalCost?.toFixed(2)} to purchase everything in stock.`
);

const itemId = prompt("Enter the ID of an item:", "1");
console.log(`The item with id #${itemId} is:`);
console.log(getItemById(inventory, +itemId));

const itemName = prompt("Enter the name of an item:", "apple");
console.log(
  `The price of ${itemName} is ${getItemPriceByName(inventory, itemName)}.`
);

const category = prompt("Enter a category you would like to see:", "fruit");
console.log(`The items in the ${category} category are:`);
console.log(getItemsByCategory(inventory, category));
