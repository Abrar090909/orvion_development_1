import { db } from "../firebase";
import { collection, addDoc, getDocs, doc, updateDoc, getDoc, query, where, deleteDoc } from "firebase/firestore";

const fetchAllProjects = async () => {
  const querySnapshot = await getDocs(collection(db, "projects"));
  const projects = [];
  querySnapshot.forEach((doc) => {
    projects.push({ _id: doc.id, ...doc.data() });
  });
  return projects;
};

const fetchMyProjects = async (userId) => {
  const q = query(collection(db, "projects"), where("assignedTo", "==", userId));
  const querySnapshot = await getDocs(q);
  const projects = [];
  querySnapshot.forEach((doc) => {
    projects.push({ _id: doc.id, ...doc.data() });
  });
  return projects;
};

const fetchAvailableProjects = async () => {
  const q = query(
    collection(db, "projects"),
    where("status", "==", "Open"),
    where("assignedTo", "==", null)
  );
  const querySnapshot = await getDocs(q);
  const projects = [];
  querySnapshot.forEach((doc) => {
    projects.push({ _id: doc.id, ...doc.data() });
  });
  return projects;
};

const fetchProjectById = async (id) => {
  const docRef = doc(db, "projects", id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { _id: docSnap.id, ...docSnap.data() };
  } else {
    throw new Error("Project not found");
  }
};

const createProject = async (projectData) => {
  const docRef = await addDoc(collection(db, "projects"), {
    ...projectData,
    createdAt: new Date().toISOString(),
    status: 'Open',
    assignedTo: null,
    assignedToName: ""
  });
  return { _id: docRef.id, ...projectData };
};

const assignFreelancer = async (projectId, freelancerId, freelancerName) => {
  const projectRef = doc(db, "projects", projectId);
  await updateDoc(projectRef, {
    assignedTo: freelancerId,
    assignedToName: freelancerName,
    status: 'Assigned'
  });
  return { message: "Freelancer assigned" };
};

const updateProjectStatus = async (projectId, status) => {
  const projectRef = doc(db, "projects", projectId);
  await updateDoc(projectRef, { status });
  return { message: "Status updated" };
};

const deleteProject = async (projectId) => {
  const projectRef = doc(db, "projects", projectId);
  await deleteDoc(projectRef);
  return { message: "Project deleted" };
};

const projectService = {
  fetchAllProjects,
  fetchMyProjects,
  fetchAvailableProjects,
  fetchProjectById,
  createProject,
  assignFreelancer,
  updateProjectStatus,
  deleteProject,
};

export default projectService;
