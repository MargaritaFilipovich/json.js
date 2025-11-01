const form = document.getElementById("contact-form");
const contactIdInput = document.getElementById("contact-id");
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const list = document.getElementById("contacts-list");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts() {
  list.innerHTML = "";
  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
    ${contact.firstName} ${contact.lastName} - ${contact.phone} - ${contact.email}
    <button onclick="editContact(${index})">Редагувати</button>
    <button onclick="deleteContact(${index})">Видалити</button>
  `;
    list.appendChild(li);
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = contactIdInput.value;
  const contact = {
    firstName: firstNameInput.value,
    lastName: lastNameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
  };
  if (id) {
    contacts[id] = contact;
  } else {
    contacts.push(contact);
  }
  saveContacts();
  renderContacts();
  form.reset();
  contactIdInput.value = "";
});

window.editContact = function (index) {
  const contact = contacts[index];
  contactIdInput.value = index;
  firstNameInput.value = contact.firstName;
  lastNameInput.value = contact.lastName;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;
};
window.deleteContact = function (index) {
  if (confirm("Видалити цей контакт?")) {
    contacts.splice(index, 1);
    saveContacts();
    renderContacts();
  }
};

renderContacts();