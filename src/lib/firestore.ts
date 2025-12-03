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
  Timestamp,
  CollectionReference,
  DocumentReference,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Project, TestCase, Bug, AutomationScript, User } from '@/types';

// Collection paths
export const COLLECTIONS = {
  USERS: 'users',
  PROJECTS: 'projects',
  TEST_CASES: 'testCases',
  BUGS: 'bugs',
  AUTOMATION_SCRIPTS: 'automationScripts',
} as const;

// Helper to get collection reference
export const getCollectionRef = (path: string) => collection(db, path);

// Helper to get document reference
export const getDocRef = (path: string, id: string) => doc(db, path, id);

// User operations
export const userOperations = {
  async create(userId: string, email: string, displayName: string): Promise<void> {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    await updateDoc(userRef, {
      email,
      displayName,
      createdAt: Timestamp.now(),
    });
  },

  async get(userId: string): Promise<User | null> {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return null;
    }
    
    return { id: userSnap.id, ...userSnap.data() } as User;
  },
};

// Project operations
export const projectOperations = {
  async create(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const projectsRef = collection(db, COLLECTIONS.PROJECTS);
    const docRef = await addDoc(projectsRef, {
      ...project,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async get(projectId: string): Promise<Project | null> {
    const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    const projectSnap = await getDoc(projectRef);
    
    if (!projectSnap.exists()) {
      return null;
    }
    
    return { id: projectSnap.id, ...projectSnap.data() } as Project;
  },

  async list(userId: string): Promise<Project[]> {
    const projectsRef = collection(db, COLLECTIONS.PROJECTS);
    const q = query(
      projectsRef,
      where('createdBy', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
