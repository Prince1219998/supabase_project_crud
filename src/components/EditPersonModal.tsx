import { useState } from "react";
import type { Personne } from "../types/Personne";
import { modifierPersonne } from "../services/personneService";

interface Props {
  personne: Personne;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditPersonModal({
  personne,
  onClose,
  onSuccess,
}: Props) {
  const [nom, setNom] = useState(personne.nom);
  const [postnom, setPostnom] = useState(personne.postnom);
  const [prenom, setPrenom] = useState(personne.prenom);
  const [age, setAge] = useState(personne.age.toString());

  async function handleUpdate() {
    const { error } = await modifierPersonne({
      id: personne.id,
      nom,
      postnom,
      prenom,
      age: Number(age),
    });

    if (error) {
      alert("Erreur");
      return;
    }

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-[500px] max-w-[90%] p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-5 pb-2 border-b border-gray-200">
          Modifier - {personne.nom}
        </h2>

        <div className="grid gap-4">
          <input
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
          <input
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Postnom"
            value={postnom}
            onChange={(e) => setPostnom(e.target.value)}
          />
          <input
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Prénom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
          <input
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            type="number"
            placeholder="Âge"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleUpdate}
            className="bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors duration-200 shadow-sm"
          >
            Sauvegarder
          </button>
          <button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-600 text-white font-medium px-5 py-2.5 rounded-lg transition-colors duration-200 shadow-sm"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}