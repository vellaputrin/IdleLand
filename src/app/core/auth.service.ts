
import { Injectable } from '@angular/core';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  onAuthStateChanged,
  User
} from 'firebase/auth';

import { ref, set } from 'firebase/database';

import { auth, database } from './firebase.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // AUTH STATE
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  }

  // REGISTER
  async register(name: string, email: string, password: string) {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    await updateProfile(user, {
      displayName: name
    });

    await set(ref(database, 'users/' + user.uid), {
      uid: user.uid,
      name: name,
      email: email,
      createdAt: new Date().toISOString()
    });

    return user;
  }

  // LOGIN
  async login(email: string, password: string) {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return userCredential.user;
  }

  // RESET PASSWORD
  async resetPassword(email: string) {
    await sendPasswordResetEmail(auth, email);
  }

  // LOGOUT
  async logout() {
    await signOut(auth);
  }

}
