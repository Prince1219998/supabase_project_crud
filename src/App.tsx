import {
  useEffect,
  useState,
} from "react";

import PersonForm
from "./components/PersonForm";

import PersonTable
from "./components/PersonTable";

import {
  getPersonnes,
} from "./services/personneService";

import type {
  Personne,
} from "./types/Personne";

function App() {

  const [personnes,
    setPersonnes] =
    useState<Personne[]>([]);

  async function charger() {

    const { data } =
      await getPersonnes();

    if (data) {
      setPersonnes(data);
    }
  }

  useEffect(() => {
    async function load(){
    await charger();
     }
     load();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        <PersonForm
          onSuccess={charger}
        />

        <PersonTable
          personnes={personnes}
          onRefresh={charger}
        />

      </div>

    </div>
  );
}

export default App;