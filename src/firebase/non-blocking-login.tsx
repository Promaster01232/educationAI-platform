'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  UserCredential,
} from 'firebase/auth';

/** Initiate anonymous sign-in. Returns promise for error handling. */
export function initiateAnonymousSignIn(authInstance: Auth): Promise<UserCredential> {
  return signInAnonymously(authInstance);
}

/** Initiate email/password sign-up. Returns promise for error handling. */
export async function initiateEmailSignUp(
  authInstance: Auth,
  email: string,
  password: string,
  name?: string
): Promise<UserCredential> {
  const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
  if (name) {
    await updateProfile(userCredential.user, { displayName: name });
  }
  return userCredential;
}

/** Initiate email/password sign-in. Returns promise for error handling. */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(authInstance, email, password);
}

/** Initiate Google sign-in. Suppresses 'auth/popup-closed-by-user' to prevent runtime errors on cancellation. */
export async function initiateGoogleSignIn(authInstance: Auth): Promise<UserCredential | void> {
  const provider = new GoogleAuthProvider();
  try {
    return await signInWithPopup(authInstance, provider);
  } catch (error: any) {
    // If the user closed the popup, we treat it as a silent cancellation
    if (error.code === 'auth/popup-closed-by-user') {
      return;
    }
    throw error;
  }
}

/** Initiate sign-out. */
export function initiateSignOut(authInstance: Auth): Promise<void> {
  return signOut(authInstance);
}
