let users = [];

function handleResponse(response) {
  return response.json();
}

const handleData = (data) => {
  users = data;
  displayTable(data);
};
const displayTable = () => {
  let tablelines = "";
  for (let index = 0; index < users.length; index++) {
    const user = users[index];
    const tableline = `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.phone}</td>
        <td>${user.email}</td>
      </tr>
    `;
    tablelines = tablelines + tableline;
  }

  const usersAsTable = users.map(
    (user) => `<tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.phone}</td>
        <td>${user.email}</td>
      </tr>
    `,
  );

  document.getElementById("users-body").innerHTML = usersAsTable.join("");
  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.add("d-none");

  const usersTable = document.getElementById("users-table");
  usersTable.classList.remove("d-none");
};

const displayGrid = () => {
  let cells = "";
  users.forEach((user) => {
    cells += `
    <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${user.id}-${user.name} </h5>
          <p class="card-title">
          <strong> Télepone : </strong>${user.phone}<br>
          <strong>Email : </strong>${user.email}</p>
        </div>
      </div>
    </div>`;
  });

  const usersAsGrille = users.map(
    (user) => `
  <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${user.id}-${user.name} </h5>
          <p class="card-title">
          <strong> Télepone : </strong>${user.phone}<br>
          <strong>Email : </strong>${user.email}</p>
        </div>
      </div>
    </div>
  `,
  );

  const usersTable = document.getElementById("users-table");
  usersTable.classList.add("d-none");

  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.remove("d-none");
  usersGrid.innerHTML = usersAsGrille.join("");
};

const search = () => {
  const searchInput = document.getElementById("search");
  const value = searchInput.value;
  const filterCriteria = searchInput.value;

  const usersAsGrille = users
    .filter((user) => {
      const name = user.name;
      return name.toLowerCase().indexOf(filterCriteria.toLowerCase()) > -1;
    })
    .map(
      (user) => `
  <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${user.id}-${user.name} </h5>
          <p class="card-title">
          <strong> Télepone : </strong>${user.phone}<br>
          <strong>Email : </strong>${user.email}</p>
        </div>
      </div>
    </div>
  `,
    );

  const usersTable = document.getElementById("users-table");
  usersTable.classList.add("d-none");

  const usersGrid = document.getElementById("users-grid");
  usersGrid.classList.remove("d-none");
  usersGrid.innerHTML = usersAsGrille.join("");
};

const sortSelect = document.getElementById("sortSelect");

function updateDisplay() {
  const sortBy = sortSelect.value;
  const order = sortOrder;

  const sorted = sortData(users, sortBy, order);
  renderTable(sorted);

  // Mettre à jour l'icône
  orderIcon.className =
    sortOrder === "asc" ? "fas fa-arrow-up" : "fas fa-arrow-down";

  // Mettre à jour le texte
  orderDisplay.textContent = sortOrder === "asc" ? "Ascendant" : "Descendant";
}

// ============================================
// ÉVÉNEMENTS
// ============================================

// Changement du critère de tri
sortSelect.addEventListener("change", updateDisplay);

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => handleResponse(response))
    .then((data) => handleData(data));
}
