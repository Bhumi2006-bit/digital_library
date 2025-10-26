// backend/upload.js
import { db } from "../src/app.js";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

/**
 * uploadBase64(fileName, className, subject, unit, base64data)
 * Store small files as base64 data URL in Firestore collection "resources"
 */
export async function uploadBase64(fileName, className, subject, unit, base64data) {
  const docRef = await addDoc(collection(db, "resources"), {
    class: String(className),
    subject,
    unit,
    fileName,
    url: base64data,     // data:url;base64,... (can be opened directly)
    createdAt: new Date().toISOString()
  });
  return { id: docRef.id };
}

/**
 * listFiles(className, subject, unit)
 * If unit is empty string -> returns all units for that class+subject
 */
export async function listFiles(className, subject, unit = "") {
  const col = collection(db, "resources");
  let q;
  if (unit && unit.trim() !== "") {
    q = query(col, where("class", "==", String(className)), where("subject", "==", subject), where("unit", "==", unit));
  } else {
    q = query(col, where("class", "==", String(className)), where("subject", "==", subject));
  }
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...(d.data()) }));
}

/**
 * deleteResource(docId)
 */
export async function deleteResource(docId) {
  if (!docId) throw new Error("Missing docId");
  await deleteDoc(doc(db, "resources", docId));
}