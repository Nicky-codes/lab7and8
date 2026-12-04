// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables

const name = "Your Name";
const city = "Your City";
let visits = 0;

visits++;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)


function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places

const places = [
  "Toronto",
  "Mississauga",
  "Vancouver",
  "Montreal",
  "Ottawa"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 },
  { title: "Iced Coffee", category: "Drinks", price: 4.5 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)

function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total += item.price;
  }

  return total;
}

show(`Total price of all four items: $${totalPrice(cafeItems)}`);