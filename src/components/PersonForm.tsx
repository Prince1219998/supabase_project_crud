import { useState } from "react";
import { ajouterPersonne } from "../services/personneService";

interface Props {
  onSuccess: () => void;
}

export default function PersonForm({ onSuccess }: Props) {
  const [nom, setNom] = useState("");
  const [postnom, setPostnom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function showNotification(type: "success" | "error", text: string) {
    setNotification({ type, text });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!nom.trim() || !postnom.trim() || !prenom.trim() || !age.trim()) {
      showNotification("error", "Tous les champs sont obligatoires.");
      return;
    }

    if (Number(age) <= 0) {
      showNotification("error", "L'âge doit être supérieur à 0.");
      return;
    }

    const { error } = await ajouterPersonne({
      nom,
      postnom,
      prenom,
      age: Number(age),
    });

    if (error) {
      console.log(error);
      showNotification("error", "Erreur lors de l'enregistrement.");
      return;
    }

    showNotification("success", "Personne enregistrée avec succès.");
    setNom("");
    setPostnom("");
    setPrenom("");
    setAge("");
    onSuccess();
  }

  return (
    <>
      {notification && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-lg shadow-lg text-white ${
            notification.type === "success" ? "bg-green-600" : "bg-red-600"
          } transition-opacity duration-300 animate-in fade-in`}
        >
          {notification.text}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6 max-w-2xl mx-auto"
      >
        <h2 className="text-xl font-bold text-gray-800 mb-5 pb-2 border-b border-gray-200">
          Ajouter une personne
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          <input
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />

          <input
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Postnom"
            value={postnom}
            onChange={(e) => setPostnom(e.target.value)}
          />

          <input
            required
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Prénom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />

          <input
            required
            type="number"
            min="1"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={!nom.trim() || !postnom.trim() || !prenom.trim() || !age.trim()}
          className="mt-6 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200 shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Enregistrer
        </button>
      </form>
    </>
  );
}