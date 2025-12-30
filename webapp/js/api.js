// api.js
const API_URL = "http://localhost:8080/project_SOA_1/api/persons";

const PersonAPI = {
  getAll: () => fetch(API_URL).then(res => res.json()),
  getById: (id) => fetch(`${API_URL}/${id}`).then(res => res.json()),
  add: (person) => fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person)
  }).then(res => res.json()),
  update: (id, person) => fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person)
  }).then(res => res.json()),
  delete: (id) => fetch(`${API_URL}/${id}`, { method: "DELETE" }),
  searchByName: (name) => fetch(`${API_URL}/name/${encodeURIComponent(name)}`)
    .then(res => res.json())
};