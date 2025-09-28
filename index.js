const API = "http://localhost:3000/books";

// Select DOM elements
const homeSection = document.querySelector("#home");
const contactForm = document.querySelector("form");

// Create a container for books
const bookContainer = document.createElement("div");
bookContainer.classList.add("book-container");
homeSection.appendChild(bookContainer);

// Fetch books from db.json
async function fetchBooks() {
  try {
    const response = await fetch("http://localhost:3000/books"); // json-server endpoint
    if (!response.ok) throw new Error("Failed to fetch books");
    const books = await response.json();
    displayBooks(books);
  } catch (error) {
    console.error(error);
    bookContainer.innerHTML = "<p>Failed to load books. Please try again later.</p>";
  }
}

// Display books dynamically
function displayBooks(books) {
  bookContainer.innerHTML = ""; // clear previous
  books.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}" />
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p>${book.description}</p>
      <p class="price">$${book.price.toFixed(2)}</p>
      <button class="add-to-cart">Add to Cart</button>
    `;

    // Add to cart functionality
    card.querySelector(".add-to-cart").addEventListener("click", () => addToCart(book));
    bookContainer.appendChild(card);
  });
}

// Cart system
let cart = [];

function addToCart(book) {
  cart.push(book);
  alert(`${book.title} added to cart! 🛒`);
  console.log("Cart:", cart);
}

// Contact form handler
contactForm.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  if (name && email && message) {
    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
  } else {
    alert("Please fill out all fields.");
  }
});

// Run on load
fetchBooks();
