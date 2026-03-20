import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  setDoc,
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { Appointment, Service, SiteSettings, UserProfile } from '../types';

// Error Handling Helper
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test Connection
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

// Site Settings
export async function getSettings(): Promise<SiteSettings | null> {
  const path = 'settings/main';
  try {
    const docRef = doc(db, path);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data() as SiteSettings : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// Real-time settings subscription so Admin updates reflect immediately.
export function subscribeToSettings(callback: (settings: SiteSettings | null) => void) {
  const path = 'settings/main';
  const docRef = doc(db, path);
  return onSnapshot(
    docRef,
    (docSnap) => {
      callback(docSnap.exists() ? (docSnap.data() as SiteSettings) : null);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function updateSettings(settings: SiteSettings) {
  const path = 'settings/main';
  try {
    const docRef = doc(db, path);
    await setDoc(docRef, settings);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Services
export function subscribeToServices(callback: (services: Service[]) => void) {
  const path = 'services';
  const q = query(collection(db, path), orderBy('order', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const services = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
    callback(services);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

export async function addService(service: Omit<Service, 'id'>) {
  const path = 'services';
  try {
    await addDoc(collection(db, path), service);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateService(id: string, service: Partial<Service>) {
  const path = `services/${id}`;
  try {
    const docRef = doc(db, 'services', id);
    await updateDoc(docRef, service);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteService(id: string) {
  const path = `services/${id}`;
  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Appointments
export async function createAppointment(appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>) {
  const path = 'appointments';
  try {
    const newAppointment = {
      ...appointment,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    await addDoc(collection(db, path), newAppointment);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToAppointments(callback: (appointments: Appointment[]) => void) {
  const path = 'appointments';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const appointments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
    callback(appointments);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
}

export async function updateAppointmentStatus(id: string, status: Appointment['status']) {
  const path = `appointments/${id}`;
  try {
    const docRef = doc(db, 'appointments', id);
    await updateDoc(docRef, { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// User Profile
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? docSnap.data() as UserProfile : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export async function createUserProfile(profile: UserProfile) {
  const path = `users/${profile.uid}`;
  try {
    const docRef = doc(db, 'users', profile.uid);
    const existing = await getDoc(docRef);
    if (!existing.exists()) {
      await setDoc(docRef, profile);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
