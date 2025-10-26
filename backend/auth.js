// backend/auth.js (FINAL ROBUST VERSION)
import { auth, db } from "../src/app.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// !!! SECURITY NOTE: This is a placeholder. 
// For production, you MUST use a secure hashing function.
function hashPassword(password) {
    return password; 
}

// Teacher (Firebase Auth) - No changes needed here, as this is working.
export async function teacherLogin(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (err) {
    // Keep generic for security, but allow the inner Firebase error message if available
    throw new Error(err?.message || "Invalid teacher credentials");
  }
}

// Student (Firestore query) - ROBUST TRIM + CASE-INSENSITIVE CHECK
export async function studentLogin(name, password) {
  // 1. Clean and normalize inputs
  const trimmedName = name.trim(); 
  const lowerTrimmedName = trimmedName.toLowerCase(); // Use for case-insensitive lookup
  const trimmedPassword = password.trim(); 
  const hashedPassword = hashPassword(trimmedPassword); 

  try {
    // 2. Query Firestore using the case-insensitive, trimmed name.
    // NOTE: If the student name was saved in Firestore with an exact mix of case 
    // (e.g., "Ravi Sharma"), this query MUST use the *exact* name as saved 
    // for Firestore to find it. However, if you are saving all names in 
    // lowercase (RECOMMENDED), then the 'lowerTrimmedName' should be used here.
    // Since we don't know your database convention, we'll try the trimmed original
    // and do the case check on the result.
    const q = query(
      collection(db, "students"),
      where("name", "==", trimmedName) // Use the original trimmed name for the Firestore query
    );
    const snap = await getDocs(q);

    if (snap.empty) {
        throw new Error("Invalid student name or password");
    }
    
    // 3. Perform secondary checks on the document data
    const studentDoc = snap.docs[0];
    const studentData = studentDoc.data();
    
    // FINAL CHECK 1: Password match (robust against whitespace)
    if (studentData.password.trim() !== hashedPassword) { 
      throw new Error("Invalid student name or password");
    }

    // FINAL CHECK 2: Case-insensitive name match (to protect against minor case mismatches)
    // This is optional if the Firestore query was exact, but good for validation.
    if (studentData.name.trim().toLowerCase() !== lowerTrimmedName) {
         throw new Error("Invalid student name or password");
    }

    // If both checks pass, return the data
    return studentData;

  } catch (err) {
    // Ensure only the generic error is returned to the user
    console.error("Student login failed:", err.message); 
    throw new Error("Invalid student name or password");
  }
}