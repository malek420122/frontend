document.getElementById("addForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const age = parseInt(document.getElementById("age").value);
  
  if (!name || isNaN(age) || age < 0) {
    alert("Veuillez remplir tous les champs correctement.");
    return;
  }

  PersonAPI.add({ name, age })
    .then(() => {
      alert("Personne ajoutée avec succès !");
      window.location.href = "index.html";
    })
    .catch(err => alert("Erreur ajout : " + err.message));
});