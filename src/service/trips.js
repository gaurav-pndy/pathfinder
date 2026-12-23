import { collection, doc, getDoc, getDocs, query, setDoc, where } from "firebase/firestore";
import { db } from "@/service/firebaseConfig";

// Same collection and document shape as before, so trips saved by the old site still open.
export async function saveTrip({ formData, tripData, email }) {
  const id = Date.now().toString();
  await setDoc(doc(db, "AiTrips", id), { userSelection: formData, tripData, userEmail: email, id });
  return id;
}

export async function getTrip(id) {
  const snap = await getDoc(doc(db, "AiTrips", id));
  return snap.exists() ? snap.data() : null;
}

export async function getUserTrips(email) {
  const snap = await getDocs(query(collection(db, "AiTrips"), where("userEmail", "==", email)));
  const trips = [];
  snap.forEach((d) => trips.push(d.data()));
  return trips.sort((a, b) => Number(b.id) - Number(a.id));
}
