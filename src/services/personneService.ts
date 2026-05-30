import { supabase } from "../lib/supabase";
import type { Personne } from "../types/Personne";

export async function getPersonnes() {
  return await supabase
    .from("personnes")
    .select("*")
    .order("id", {
      ascending: false,
    });
}

export async function ajouterPersonne(
  personne: Personne
) {
  return await supabase
    .from("personnes")
    .insert([personne]);
}

export async function supprimerPersonne(
  id: number
) {
  return await supabase
    .from("personnes")
    .delete()
    .eq("id", id);
}

export async function modifierPersonne(
  personne: Personne
) {
  return await supabase
    .from("personnes")
    .update({
      nom: personne.nom,
      postnom: personne.postnom,
      prenom: personne.prenom,
      age: personne.age,
    })
    .eq("id", personne.id);
}