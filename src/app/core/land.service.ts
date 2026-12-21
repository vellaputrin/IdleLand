
import { Injectable } from '@angular/core';

import {
  ref,
  push,
  set,
  get,
  update,
  remove
} from 'firebase/database';

import { auth, database } from './firebase.config';

export interface Land {
  id?: string;
  name: string;
  address: string;
  area: number;
  condition: string;
  potential: string;
  description: string;
  latitude: number | null;
  longitude: number | null;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LandService {

  // Mengambil referensi data lahan milik pengguna yang sedang login
  private getUserLandsRef() {
    const user = auth.currentUser;

    if (!user) {
      throw new Error('Pengguna belum login.');
    }

    return ref(database, `users/${user.uid}/lands`);
  }

  // CREATE: Menambahkan data lahan
  async addLand(land: Land) {
    const newLandRef = push(this.getUserLandsRef());

    await set(newLandRef, {
      ...land,
      createdAt: new Date().toISOString()
    });

    return newLandRef.key;
  }

  // READ: Mengambil seluruh data lahan pengguna
  async getLands(): Promise<Land[]> {
    const snapshot = await get(this.getUserLandsRef());

    if (!snapshot.exists()) {
      return [];
    }

    const data = snapshot.val();

    return Object.keys(data).map((id) => ({
      id,
      ...data[id]
    }));
  }

  // UPDATE: Memperbarui data lahan
  async updateLand(id: string, land: Partial<Land>) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error('Pengguna belum login.');
    }

    const landRef = ref(
      database,
      `users/${user.uid}/lands/${id}`
    );

    await update(landRef, {
      ...land,
      updatedAt: new Date().toISOString()
    });
  }

  // DELETE: Menghapus data lahan
  async deleteLand(id: string) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error('Pengguna belum login.');
    }

    const landRef = ref(
      database,
      `users/${user.uid}/lands/${id}`
    );

    await remove(landRef);
  }
}
