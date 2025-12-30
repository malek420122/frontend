document.addEventListener("DOMContentLoaded", function() {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  
  if (!id) {
    alert("ID manquant dans l'URL");
    window.location.href = "index.html";
    return;
  }

  PersonAPI.getById(id)
    .then(person => {
      document.getElementById("id").value = person.id;
      document.getElementById("name").value = person.name;
      document.getElementById("age").value = person.age;
    })
    .catch(err => {
      alert("Personne non trouvée.");
      window.location.href = "index.html";
    });
});

document.getElementById("editForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value.trim();
  const age = parseInt(document.getElementById("age").value);

  if (!name || isNaN(age) || age < 0) {
    alert("Veuillez remplir tous les champs correctement.");
    return;
  }

  PersonAPI.update(id, { name, age })
    .then(() => {
      alert("Personne modifiée avec succès !");
      window.location.href = "index.html";
    })
    .catch(err => alert("Erreur modification : " + err.message));
});