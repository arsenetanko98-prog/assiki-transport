
// ======================================
// ASSIKI TRANSPORT - APPLICATION
// ======================================

// CONFIGURATION SUPABASE
const SUPABASE_URL = "https://xckucvadiflhoaryxuvw.supabase.co

";
const SUPABASE_ANON_KEY ="sb_publishable_drOEtreet2YY2r4cRNIRQg_k49KK8m_";

// Connexion à Supabase
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const destinations = [
  {
    ville: "Destination 1",
    description: "Informations sur cette destination",
    prix: null
  },
  {
    ville: "Destination 2",
    description: "Informations sur cette destination",
    prix: null
  },
  {
    ville: "Destination 3",
    description: "Informations sur cette destination",
    prix: null
  }
];

// AFFICHAGE DES DESTINATIONS

const destinationList = document.getElementById("destination-list");

if (destinationList) {
  destinationList.innerHTML = destinations.map(destination => `
    <article class="destination-card">
      <h3>${destination.ville}</h3>
      <p>${destination.description}</p>
      <p>Tarif : À définir</p>
    </article>
  `).join("");
}

// FORMULAIRE DE RÉSERVATION

const bookingArea = document.getElementById("booking-area");

if (bookingArea) {
  bookingArea.innerHTML = `
    <form id="booking-form">

      <label for="nom">Nom complet</label>
      <input
        type="text"
        id="nom"
        placeholder="Votre nom complet"
        required
      >

      <label for="telephone">Téléphone</label>
      <input
        type="tel"
        id="telephone"
        placeholder="Votre numéro de téléphone"
        required
      >

      <label for="depart">Ville de départ</label>
      <input
        type="text"
        id="depart"
        placeholder="Ville de départ"
        required
      >

      <label for="destination">Destination</label>
      <select id="destination" required>
        <option value="">Choisir une destination</option>
        ${destinations.map(d => `
          <option value="${d.ville}">${d.ville}</option>
        `).join("")}
      </select>

      <label for="date">Date du voyage</label>
      <input type="date" id="date" required>

      <label for="places">Nombre de passagers</label>
      <input
        type="number"
        id="places"
        min="1"
        max="20"
        value="1"
        required
      >

      <button type="submit" class="btn">
        Envoyer ma demande
      </button>

      <p id="booking-message" role="status"></p>

    </form>
  `;

  const form = document.getElementById("booking-form");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const demande = {
      nom: document.getElementById("nom").value,
      telephone: document.getElementById("telephone").value,
      depart: document.getElementById("depart").value,
      destination: document.getElementById("destination").value,
      date: document.getElementById("date").value,
      passagers: document.getElementById("places").value
    };

    document.getElementById("booking-message").textContent =
      "Votre demande a été préparée. La confirmation des réservations sera activée après connexion au serveur.";

    console.log("Demande de réservation :", demande);
  });
}

// DATE MINIMALE DU VOYAGE

const dateInput = document.getElementById("date");

if (dateInput) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localDate;
}

// FIN DU SCRIPT ASSIKI TRANSPORT
