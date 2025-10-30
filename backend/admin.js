// backend/admin.js
import { db } from "../src/app.js";
import { doc, deleteDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

/**
 * deleteTeacher(email)
 * Deletes the teacher's document from Firestore.
 */
export async function deleteTeacher(email) {
    const id = email.trim().split("@")[0];
    if (!id) throw new Error("Invalid email.");
    
    // Delete Firestore Document using the teacher's email prefix as the ID
    await deleteDoc(doc(db, "teachers", id));
    
    return { success: true };
}

/**
 * deleteStudent(name)
 * Deletes the student's document from Firestore using the normalized ID.
 */
export async function deleteStudent(name) {
    const trimmedName = name.trim();
    if (!trimmedName) throw new Error("Invalid student name.");

    // The document ID is stored as lowercase with underscores
    const docId = trimmedName.toLowerCase().replace(/\s+/g, '_'); 
    
    // Delete Firestore Document
    await deleteDoc(doc(db, "students", docId));
    
    return { success: true };
}