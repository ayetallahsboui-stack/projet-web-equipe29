/* ==========================================================
   ATHLETIX : script unique (js/script.js)
   Partie 1 : le panier (enregistré dans localStorage)
   Partie 2 : le formulaire de contact (vérifications + tableau)
   Un même script sert toutes les pages : on teste donc si
   l'élément existe avant de l'utiliser.
   ========================================================== */

/* ==================== PARTIE 1 : PANIER ==================== */

// On récupère le panier enregistré (ou un tableau vide)
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Enregistre le panier dans le navigateur
function sauvegarderPanier() {
  localStorage.setItem("panier", JSON.stringify(panier));
}

// Affiche le nombre d'articles dans le menu : PANIER (n)
function afficherCompteur() {
  let nombre = 0;
  for (let i = 0; i < panier.length; i++) {
    nombre = nombre + panier[i].qte;
  }
  document.getElementById("nombre").textContent = nombre;
  return nombre;
}

// Clic sur "AJOUTER AU PANIER" : on lit le nom et le prix du bouton
function ajouterAuPanier(event) {
  const bouton = event.target;
  const nom = bouton.dataset.nom;
  const prix = Number(bouton.dataset.prix);

  // Si le produit est déjà dans le panier, on ajoute 1 à la quantité
  let trouve = false;
  for (let i = 0; i < panier.length; i++) {
    if (panier[i].nom === nom) {
      panier[i].qte = panier[i].qte + 1;
      trouve = true;
    }
  }
  if (!trouve) {
    panier.push({ nom: nom, prix: prix, qte: 1 });
  }
  sauvegarderPanier();
  afficherCompteur();
  bouton.textContent = "AJOUTÉ ✓";
}

// Page panier.html : affiche la liste et le total
function afficherPanier() {
  const liste = document.getElementById("liste-panier");
  liste.textContent = "";
  let total = 0;
  for (let i = 0; i < panier.length; i++) {
    const li = document.createElement("li");
    li.textContent = panier[i].nom + " × " + panier[i].qte + " : " + panier[i].prix * panier[i].qte + " DT";
    liste.appendChild(li);
    total = total + panier[i].prix * panier[i].qte;
  }
  if (panier.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Ton panier est vide.";
    liste.appendChild(li);
  }
  document.getElementById("nombre-panier").textContent = afficherCompteur();
  document.getElementById("total").textContent = total;
  if (total >= 150) {
    document.getElementById("livraison").textContent = "Livraison offerte !";
  } else {
    document.getElementById("livraison").textContent = "Plus que " + (150 - total) + " DT pour la livraison offerte.";
  }
}

// Bouton "Vider le panier"
function viderPanier() {
  panier = [];
  sauvegarderPanier();
  afficherPanier();
}

afficherCompteur();

// Boutons "AJOUTER AU PANIER" (pages accueil et produits)
const boutonsAjout = document.getElementsByClassName("btn-ajout");
for (let i = 0; i < boutonsAjout.length; i++) {
  boutonsAjout[i].addEventListener("click", ajouterAuPanier);
}

// Page panier
if (document.getElementById("liste-panier")) {
  afficherPanier();
  document.getElementById("viderPanier").addEventListener("click", viderPanier);
}

/* ==================== PARTIE 2 : FORMULAIRE ==================== */

// Affiche ou efface le message d'erreur et colore le champ (rouge / vert).
// message vide = champ valide. Retourne true ou false.
function marquer(idChamp, idErreur, message) {
  const champ = document.getElementById(idChamp);
  const erreur = document.getElementById(idErreur);
  if (message !== "") {
    erreur.textContent = message;
    champ.classList.add("invalide");
    champ.classList.remove("valide");
    return false;
  }
  erreur.textContent = "";
  champ.classList.add("valide");
  champ.classList.remove("invalide");
  return true;
}

// Vérifie un champ nom ou prénom : non vide, lettres uniquement, 3 caractères minimum
function verifierUnNom(idChamp, idErreur, libelle) {
  const valeur = document.getElementById(idChamp).value.trim();
  let message = "";
  if (valeur === "") {
    message = libelle + " obligatoire";
  } else if (valeur.length < 3) {
    message = libelle + " : au moins 3 caractères";
  } else if (!/^[A-Za-zÀ-ÿ\s'-]+$/.test(valeur)) {
    message = libelle + " : lettres uniquement";
  }
  return marquer(idChamp, idErreur, message);
}

function verifierNom() {
  const nomOk = verifierUnNom("nom", "erreurNom", "Nom");
  const prenomOk = verifierUnNom("prenom", "erreurPrenom", "Prénom");
  return nomOk && prenomOk;
}

// L'e-mail doit contenir @ et un point après le @
function verifierEmail() {
  const email = document.getElementById("email").value.trim();
  let message = "";
  if (email === "") {
    message = "L'e-mail est obligatoire";
  } else if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@") + 2 || email.lastIndexOf(".") === email.length - 1) {
    message = "Adresse e-mail invalide (exemple@site.com)";
  }
  return marquer("email", "erreurEmail", message);
}

// Le téléphone doit contenir exactement 8 chiffres
function verifierTelephone() {
  const tel = document.getElementById("telephone").value.trim();
  let message = "";
  if (!/^[0-9]{8}$/.test(tel)) {
    message = "Le téléphone doit contenir exactement 8 chiffres";
  }
  return marquer("telephone", "erreurTelephone", message);
}

// La date doit être remplie et pas dans le futur
function verifierDate() {
  const valeur = document.getElementById("naissance").value;
  let message = "";
  if (valeur === "") {
    message = "La date de naissance est obligatoire";
  } else if (new Date(valeur) > new Date()) {
    message = "La date ne peut pas être dans le futur";
  }
  return marquer("naissance", "erreurNaissance", message);
}

// Genre : un bouton radio doit être coché (getElementsByName + boucle for)
function verifierGenre() {
  const choix = document.getElementsByName("genre");
  let coche = false;
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      coche = true;
    }
  }
  return marquer("groupeGenre", "erreurGenre", coche ? "" : "Choisis un genre");
}

// Centres d'intérêt : au moins une case cochée
function verifierInterets() {
  const choix = document.getElementsByName("interets");
  let nombre = 0;
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      nombre = nombre + 1;
    }
  }
  return marquer("groupeInterets", "erreurInterets", nombre > 0 ? "" : "Choisis au moins un centre d'intérêt");
}

// Message : entre 10 et 300 caractères
function verifierMessage() {
  const longueur = document.getElementById("message").value.trim().length;
  let message = "";
  if (longueur < 10) {
    message = "Le message doit contenir au moins 10 caractères";
  } else if (longueur > 300) {
    message = "Le message ne doit pas dépasser 300 caractères";
  }
  return marquer("message", "erreurMessage", message);
}

// Retourne les valeurs cochées d'un groupe (radio ou cases à cocher)
function valeursCochees(nom) {
  const choix = document.getElementsByName(nom);
  let texte = "";
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      texte = texte + (texte === "" ? "" : ", ") + choix[i].value;
    }
  }
  return texte;
}

// Affiche ou cache le texte "Aucune demande pour le moment"
function majVide() {
  document.getElementById("aucuneLigne").hidden = document.getElementById("tableResultats").rows.length > 1;
}

// Ajoute une ligne dans le tableau : une cellule par champ + bouton Supprimer
function afficherDansTableau() {
  const tableau = document.getElementById("tableResultats");
  const ligne = tableau.insertRow(-1);
  const seances = document.getElementById("seances").value.trim();
  ligne.insertCell(0).textContent = document.getElementById("nom").value.trim();
  ligne.insertCell(1).textContent = document.getElementById("prenom").value.trim();
  ligne.insertCell(2).textContent = document.getElementById("email").value.trim();
  ligne.insertCell(3).textContent = document.getElementById("telephone").value.trim();
  ligne.insertCell(4).textContent = document.getElementById("naissance").value;
  ligne.insertCell(5).textContent = valeursCochees("genre");
  ligne.insertCell(6).textContent = valeursCochees("interets");
  ligne.insertCell(7).textContent = document.getElementById("sujet").value;
  ligne.insertCell(8).textContent = seances === "" ? "-" : seances;
  ligne.insertCell(9).textContent = document.getElementById("message").value.trim();

  // Dernière cellule : le bouton Supprimer
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Supprimer";
  bouton.addEventListener("click", supprimerLigne);
  ligne.insertCell(10).appendChild(bouton);
  majVide();
}

// Supprime la ligne du bouton cliqué (bouton -> cellule -> ligne)
function supprimerLigne(event) {
  const ligne = event.target.parentNode.parentNode;
  document.getElementById("tableResultats").deleteRow(ligne.rowIndex);
  majVide();
}

// Remet le formulaire à zéro : valeurs, messages d'erreur et couleurs
function viderFormulaire() {
  document.getElementById("formContact").reset();
  const champs = ["nom", "prenom", "email", "telephone", "naissance", "groupeGenre", "groupeInterets", "message"];
  const erreurs = ["erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone", "erreurNaissance", "erreurGenre", "erreurInterets", "erreurMessage"];
  for (let i = 0; i < champs.length; i++) {
    document.getElementById(champs[i]).classList.remove("valide", "invalide");
    document.getElementById(erreurs[i]).textContent = "";
  }
}

// Clic sur ENVOYER : on lance toutes les vérifications.
// L'opérateur & (et non &&) exécute TOUTES les vérifications,
// donc toutes les erreurs s'affichent en même temps.
function validerFormulaire(event) {
  event.preventDefault();
  const ok = verifierNom() & verifierEmail() & verifierTelephone() & verifierDate()
           & verifierGenre() & verifierInterets() & verifierMessage();
  if (ok) {
    afficherDansTableau();
    viderFormulaire();
    document.getElementById("messageSucces").textContent = "Merci ! Ta demande a été ajoutée au tableau ci-dessous.";
  } else {
    document.getElementById("messageSucces").textContent = "";
  }
}

// Branchement des événements (seulement sur la page contact)
if (document.getElementById("formContact")) {
  document.getElementById("formContact").addEventListener("submit", validerFormulaire);
  document.getElementById("btnVider").addEventListener("click", function () {
    viderFormulaire();
    document.getElementById("messageSucces").textContent = "";
  });
  // Vérification en direct quand on quitte un champ
  document.getElementById("nom").addEventListener("blur", verifierNom);
  document.getElementById("prenom").addEventListener("blur", verifierNom);
  document.getElementById("email").addEventListener("blur", verifierEmail);
  document.getElementById("telephone").addEventListener("blur", verifierTelephone);
  document.getElementById("naissance").addEventListener("blur", verifierDate);
  document.getElementById("message").addEventListener("input", verifierMessage);
  majVide();
}
