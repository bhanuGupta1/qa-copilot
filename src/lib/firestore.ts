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
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Project[];
  },

  async update(projectId: string, updates: Partial<Project>): Promise<void> {
    const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await updateDoc(projectRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  },

  async delete(projectId: string): Promise<void> {
    // Delete project
    const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId);
    await deleteDoc(projectRef);
    
    // Delete subcollections (test cases, bugs, automation scripts)
    await Promise.all([
      testCaseOperations.deleteAll(projectId),
      bugOperations.deleteAll(projectId),
      automationScriptOperations.deleteAll(projectId),
    ]);
  },
};

// Test case operations
export const testCaseOperations = {
  async create(projectId: string, testCase: Omit<TestCase, 'id' | 'createdAt'>): Promise<string> {
    const testCasesRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.TEST_CASES);
    const docRef = await addDoc(testCasesRef, {
      ...testCase,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async get(projectId: string, testCaseId: string): Promise<TestCase | null> {
    const testCaseRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.TEST_CASES, testCaseId);
    const testCaseSnap = await getDoc(testCaseRef);
    
    if (!testCaseSnap.exists()) {
      return null;
    }
    
    return { id: testCaseSnap.id, ...testCaseSnap.data() } as TestCase;
  },

  async list(projectId: string): Promise<TestCase[]> {
    const testCasesRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.TEST_CASES);
    const q = query(testCasesRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as TestCase[];
  },

  async delete(projectId: string, testCaseId: string): Promise<void> {
    const testCaseRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.TEST_CASES, testCaseId);
    await deleteDoc(testCaseRef);
  },

  async deleteAll(projectId: string): Promise<void> {
    const testCasesRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.TEST_CASES);
    const querySnapshot = await getDocs(testCasesRef);
    
    const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
  },
};

// Bug operations
export const bugOperations = {
  async create(projectId: string, bug: Omit<Bug, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const bugsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS);
    const docRef = await addDoc(bugsRef, {
      ...bug,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async get(projectId: string, bugId: string): Promise<Bug | null> {
    const bugRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS, bugId);
    const bugSnap = await getDoc(bugRef);
    
    if (!bugSnap.exists()) {
      return null;
    }
    
    return { id: bugSnap.id, ...bugSnap.data() } as Bug;
  },

  async list(projectId: string): Promise<Bug[]> {
    const bugsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS);
    const q = query(bugsRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Bug[];
  },

  async update(projectId: string, bugId: string, updates: Partial<Bug>): Promise<void> {
    const bugRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS, bugId);
    await updateDoc(bugRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  },

  async delete(projectId: string, bugId: string): Promise<void> {
    const bugRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS, bugId);
    await deleteDoc(bugRef);
  },

  async deleteAll(projectId: string): Promise<void> {
    const bugsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.BUGS);
    const querySnapshot = await getDocs(bugsRef);
    
    const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
  },
};

// Automation script operations
export const automationScriptOperations = {
  async create(projectId: string, script: Omit<AutomationScript, 'id' | 'createdAt'>): Promise<string> {
    const scriptsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.AUTOMATION_SCRIPTS);
    const docRef = await addDoc(scriptsRef, {
      ...script,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async get(projectId: string, scriptId: string): Promise<AutomationScript | null> {
    const scriptRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.AUTOMATION_SCRIPTS, scriptId);
    const scriptSnap = await getDoc(scriptRef);
    
    if (!scriptSnap.exists()) {
      return null;
    }
    
    return { id: scriptSnap.id, ...scriptSnap.data() } as AutomationScript;
  },

  async list(projectId: string): Promise<AutomationScript[]> {
    const scriptsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.AUTOMATION_SCRIPTS);
    const q = query(scriptsRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as AutomationScript[];
  },

  async delete(projectId: string, scriptId: string): Promise<void> {
    const scriptRef = doc(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.AUTOMATION_SCRIPTS, scriptId);
    await deleteDoc(scriptRef);
  },

  async deleteAll(projectId: string): Promise<void> {
    const scriptsRef = collection(db, COLLECTIONS.PROJECTS, projectId, COLLECTIONS.AUTOMATION_SCRIPTS);
    const querySnapshot = await getDocs(scriptsRef);
    
    const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
  },
};
