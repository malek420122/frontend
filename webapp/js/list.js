function loadPersons() {
  toggleLoading(true);
  PersonAPI.getAll()  
    .then(persons => {
      displayPersons(persons);
      document.getElementById("noData").style.display = persons.length === 0 ? "block" : "none";
    })
    .catch(err => alert("Erreur: " + err.message))
    .finally(() => toggleLoading(false));
}

function displayPersons(persons) {
  const tbody = document.querySelector("#personsTable tbody");
  tbody.innerHTML = "";
  persons.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>
        <a href="edit.html?id=${p.id}" class="btn btn-sm btn-warning">✏️</a>
        <button onclick="deletePerson(${p.id})" class="btn btn-sm btn-danger">🗑️</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function deletePerson(id) {
  if (!confirm("Supprimer ?")) return;
  PersonAPI.delete(id)
    .then(() => loadPersons())
    .catch(err => alert("Erreur suppression: " + err.message));
}

function searchPersons() {
  const name = document.getElementById("searchInput").value.trim();
  if (!name) {
    loadPersons();
    return;
  }
  toggleLoading(true);
  PersonAPI.searchByName(name)
    .then(persons => {
      displayPersons(persons);
      document.getElementById("noData").style.display = persons.length === 0 ? "block" : "none";
    })
    .catch(err => alert("Erreur recherche: " + err.message))
    .finally(() => toggleLoading(false));
}

function toggleLoading(show) {
  document.getElementById("loading").style.display = show ? "block" : "none";
}

// Auto-load on page load
document.addEventListener("DOMContentLoaded", loadPersons);