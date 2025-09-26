import { Home, IndianRupee, Filter } from "lucide-react"; // Importe les icônes nécessaires de Lucide React
import { motion } from "framer-motion"; // Importe le composant motion de Framer Motion pour les animations

// Tableaux de données pour les options de filtre
const propertyTypes = ["Maison", "Appartement", "Villa", "Bureau"];
const availabilityTypes = ["Louer", "Acheter", "Bail"]; // Traduction de "Rent", "Buy", "Lease"
const priceRanges = [
  { min: 0, max: 30000, label: "Moins 30k" }, // Traduction de "Under 30k"
  { min: 30000, max: 50000, label: "30k - 50k" },
  { min: 50000, max: 100000, label: "50k - 100k" },
  { min: 100000, max: Number.MAX_SAFE_INTEGER, label: "Plus de 100k" } // Traduction de "Above 100k"
];

// Options pour le nombre de chambres et de salles de bain
const numRoomsOptions = ["0", "1", "2", "3", "4", "5+"];

const FilterSection = ({ filters, setFilters, onApplyFilters }) => {
  // Gère le changement des inputs de filtre (select, etc.)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value // Met à jour le filtre correspondant
    }));
  };

  // Gère le changement de la plage de prix
  const handlePriceRangeChange = (min, max) => {
    setFilters(prev => ({
      ...prev,
      priceRange: [min, max] // Met à jour la plage de prix
    }));
  };

  // Réinitialise tous les filtres à leurs valeurs par défaut
  const handleReset = () => {
    setFilters({
      propertyType: "",
      priceRange: [0, Number.MAX_SAFE_INTEGER],
      bedrooms: "0",
      bathrooms: "0",
      availability: "",
      searchQuery: "", // Assurez-vous que ceci est également réinitialisé si utilisé
      sortBy: "" // Assurez-vous que ceci est également réinitialisé si utilisé
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }} // Animation d'entrée : commence invisible et légèrement décalé à gauche
      animate={{ opacity: 1, x: 0 }} // Anime pour devenir visible et en position normale
      exit={{ opacity: 0, x: -20 }} // Animation de sortie : devient invisible et décalé à gauche
      className="bg-white p-6 rounded-xl shadow-lg"
    >
      {/* En-tête de la section des filtres */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-blue-600" /> {/* Icône de filtre */}
          <h2 className="text-lg font-semibold">Filtres</h2> {/* Titre de la section */}
        </div>
        <button
          onClick={handleReset} // Appelle handleReset au clic
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Réinitialiser tout
        </button>
      </div>

      <div className="space-y-6">
        {/* Type de propriété */}
        <div className="filter-group">
          <label className="filter-label">
            <Home className="w-4 h-4 mr-2" /> {/* Icône de maison */}
            Type de propriété
          </label>
          <div className="grid grid-cols-2 gap-2">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleChange({
                  target: { name: "propertyType", value: type.toLowerCase() } // Convertit en minuscules pour la valeur du filtre
                })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${filters.propertyType === type.toLowerCase() // Applique des styles différents si ce filtre est sélectionné
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Plage de prix */}
        <div className="filter-group">
          <label className="filter-label">
           <IndianRupee className="w-4 h-4 mr-2" /> {/* Icône de roupie indienne (ou autre monnaie si nécessaire) */}
            Tranche de prix
          </label>
          <div className="grid grid-cols-2 gap-2">
            {priceRanges.map(({ min, max, label }) => (
              <button
                key={label}
                onClick={() => handlePriceRangeChange(min, max)} // Gère le changement de plage de prix
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${filters.priceRange[0] === min && filters.priceRange[1] === max // Applique des styles si cette plage de prix est sélectionnée
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Nombre de chambres */}
        <div className="filter-group">
          <label className="filter-label">
            <Home className="w-4 h-4 mr-2" /> {/* Icône de maison pour les chambres */}
            Chambres
          </label>
          <select
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-800"
          >
            {numRoomsOptions.map((num) => (
              <option key={num} value={num}>
                {num === "0" ? "Toutes" : num} {/* Affiche "Toutes" pour 0, sinon le nombre */}
              </option>
            ))}
          </select>
        </div>

        {/* Nombre de salles de bain */}
        <div className="filter-group">
          <label className="filter-label">
            <Home className="w-4 h-4 mr-2" /> {/* Icône de maison pour les salles de bain */}
            Salles de bain
          </label>
          <select
            name="bathrooms"
            value={filters.bathrooms}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-800"
          >
            {numRoomsOptions.map((num) => (
              <option key={num} value={num}>
                {num === "0" ? "Toutes" : num} {/* Affiche "Toutes" pour 0, sinon le nombre */}
              </option>
            ))}
          </select>
        </div>

        {/* Disponibilité */}
        <div className="filter-group">
          <label className="filter-label">
            <Filter className="w-4 h-4 mr-2" /> {/* Icône de filtre pour la disponibilité */}
            Disponibilité
          </label>
          <div className="grid grid-cols-2 gap-2"> {/* Ou grid-cols-3 si vous avez 3 options */}
            {availabilityTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleChange({
                  target: { name: "availability", value: type.toLowerCase() }
                })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${filters.availability === type.toLowerCase()
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Bouton pour appliquer les filtres */}
        <div className="flex space-x-4 mt-8">
          <button
            onClick={() => onApplyFilters(filters)} // Appelle onApplyFilters avec les filtres actuels
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700
              transition-colors font-medium"
          >
            Appliquer les filtres
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterSection;