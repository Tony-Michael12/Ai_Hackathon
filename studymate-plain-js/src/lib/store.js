import { useState, useEffect } from 'react';

// --- INITIAL MOCK DATA ---
const INITIAL_MATERIALS = [
  {
    id: 'm1',
    title: 'Introduction to Operating Systems',
    subject: 'Computer Science',
    type: 'pdf',
    uploadedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    summary: 'An **Operating System (OS)** is system software that manages computer hardware and software resources. It provides common services for computer programs. The key components include the **kernel**, which is the core of the OS, **process management**, **memory management**, and **file systems**. A process is a program in execution, whereas a thread is a lightweight process.',
    flashcards: [
      { id: 'f1', front: 'What is an Operating System?', back: 'System software that manages computer hardware and software resources.', status: 'new' },
      { id: 'f2', front: 'What is the kernel?', back: 'The core component of an OS that has complete control over everything in the system.', status: 'review' },
      { id: 'f3', front: 'Difference between process and thread?', back: 'A process is a program in execution. A thread is a lightweight process within a process.', status: 'known' },
    ],
    exam: [
      { id: 'e1', type: 'multiple-choice', question: 'Which of the following is the core of the OS?', options: ['Shell', 'Kernel', 'GUI', 'Compiler'], correctAnswer: 'Kernel', explanation: 'The kernel is the core component that manages operations and hardware.' },
      { id: 'e2', type: 'true-false', question: 'A thread is heavier than a process.', correctAnswer: 'False', explanation: 'A thread is a lightweight process, meaning it takes fewer resources than a process.' },
    ]
  },
  {
    id: 'm2',
    title: 'Cellular Respiration Notes',
    subject: 'Biology',
    type: 'text',
    uploadedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    summary: '**Cellular respiration** is the process by which biological fuels are oxidized in the presence of an inorganic electron acceptor, such as oxygen, to produce large amounts of energy, to drive the bulk production of **ATP**. Glycolysis is the first step, occurring in the cytoplasm, followed by the Krebs cycle and oxidative phosphorylation in the mitochondria.',
    flashcards: [
      { id: 'f4', front: 'Where does glycolysis occur?', back: 'In the cytoplasm.', status: 'known' },
      { id: 'f5', front: 'What is the main product of cellular respiration?', back: 'ATP (Adenosine Triphosphate)', status: 'new' },
    ],
    exam: []
  }
];

const INITIAL_ROADMAPS = [
  {
    id: 'r1',
    field: 'Frontend Development',
    title: 'Modern React Developer',
    description: 'Master React, hooks, state management, and modern styling.',
    progress: 33,
    root: {
      id: 'n1', title: 'HTML & CSS', description: 'The fundamentals of the web.', completed: true,
      children: [
        {
          id: 'n2', title: 'JavaScript Basics', description: 'Variables, functions, loops, and DOM manipulation.', completed: true,
          children: [
            {
              id: 'n3', title: 'React Fundamentals', description: 'Components, JSX, and Props.', completed: false,
              children: [
                { id: 'n4', title: 'Hooks', description: 'useState, useEffect, and custom hooks.', completed: false, children: [] },
                { id: 'n5', title: 'Routing', description: 'Client-side routing with React Router or Wouter.', completed: false, children: [] }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    id: 'r2',
    field: 'Data Science',
    title: 'Python Data Analyst',
    description: 'Learn pandas, numpy, and basic machine learning.',
    progress: 0,
    root: {
      id: 'd1', title: 'Python Basics', description: 'Learn Python syntax and data structures.', completed: false,
      children: [
        { id: 'd2', title: 'Pandas & NumPy', description: 'Data manipulation and analysis.', completed: false, children: [] }
      ]
    }
  }
];

// --- MODULE-LEVEL STATE ---
let materials = [...INITIAL_MATERIALS];
let roadmaps = [...INITIAL_ROADMAPS];
let user = { id: 'u1', name: 'Alex Student', email: 'alex@example.com' };

const listeners = new Set();
const notify = () => listeners.forEach(l => l());

export function useMockStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handle = () => setTick(t => t + 1);
    listeners.add(handle);
    return () => { listeners.delete(handle); };
  }, []);

  return { materials, roadmaps, user };
}

export function useAuth() {
  const { user: currentUser } = useMockStore();

  const login = async () => {
    await new Promise(r => setTimeout(r, 800));
    user = { id: 'u1', name: 'Alex Student', email: 'alex@example.com' };
    notify();
  };

  const logout = async () => {
    await new Promise(r => setTimeout(r, 400));
    user = null;
    notify();
  };

  return { user: currentUser, login, logout };
}

export function useMaterials() {
  const { materials: mats } = useMockStore();

  const addMaterial = async (data) => {
    await new Promise(r => setTimeout(r, 1200));
    const newMaterial = {
      id: Math.random().toString(36).substring(7),
      title: data.title || 'Untitled',
      subject: data.subject || 'General',
      type: data.type || 'text',
      uploadedAt: new Date().toISOString(),
      summary: 'Generating summary... (Mock data)',
      flashcards: [],
      exam: []
    };
    materials.unshift(newMaterial);
    notify();

    setTimeout(() => {
      const idx = materials.findIndex(m => m.id === newMaterial.id);
      if (idx !== -1) {
        materials[idx].summary = 'This is an **AI-generated summary** of the uploaded content. Key concepts include **learning**, **retention**, and **active recall**.';
        notify();
      }
    }, 2500);

    return newMaterial;
  };

  const deleteMaterial = async (id) => {
    await new Promise(r => setTimeout(r, 400));
    const idx = materials.findIndex(m => m.id === id);
    if (idx !== -1) {
      materials.splice(idx, 1);
      notify();
    }
  };

  const updateFlashcard = async (materialId, cardId, status) => {
    const mat = materials.find(m => m.id === materialId);
    if (mat) {
      const card = mat.flashcards.find(c => c.id === cardId);
      if (card) {
        card.status = status;
        notify();
      }
    }
  };

  const generateExam = async (materialId) => {
    await new Promise(r => setTimeout(r, 2000));
    const mat = materials.find(m => m.id === materialId);
    if (mat) {
      mat.exam = [
        { id: Math.random().toString(36), type: 'multiple-choice', question: 'What is active recall?', options: ['Reading passively', 'Testing yourself', 'Highlighting text', 'Sleeping'], correctAnswer: 'Testing yourself', explanation: 'Active recall involves retrieving information from memory.' },
        { id: Math.random().toString(36), type: 'true-false', question: 'Spacing out study sessions improves retention.', correctAnswer: 'True', explanation: 'The spacing effect helps cement knowledge into long-term memory.' }
      ];
      notify();
    }
  };

  return { materials: mats, addMaterial, deleteMaterial, updateFlashcard, generateExam };
}

export function useRoadmaps() {
  const { roadmaps: rmaps } = useMockStore();

  const toggleNode = async (roadmapId, nodeId) => {
    const roadmap = roadmaps.find(r => r.id === roadmapId);
    if (!roadmap) return;

    const traverse = (node) => {
      if (node.id === nodeId) {
        node.completed = !node.completed;
        return true;
      }
      for (const child of node.children) {
        if (traverse(child)) return true;
      }
      return false;
    };

    traverse(roadmap.root);

    let total = 0;
    let completed = 0;
    const count = (n) => {
      total++;
      if (n.completed) completed++;
      n.children.forEach(count);
    };
    count(roadmap.root);

    roadmap.progress = Math.round((completed / total) * 100);
    notify();
  };

  const generateRoadmap = async (field) => {
    await new Promise(r => setTimeout(r, 2000));
    const newRoadmap = {
      id: Math.random().toString(36).substring(7),
      field,
      title: `Custom ${field} Journey`,
      description: `Your AI-generated roadmap for ${field}.`,
      progress: 0,
      root: {
        id: Math.random().toString(36),
        title: 'Introduction',
        description: `Basics of ${field}.`,
        completed: false,
        children: []
      }
    };
    roadmaps.push(newRoadmap);
    notify();
    return newRoadmap;
  };

  return { roadmaps: rmaps, toggleNode, generateRoadmap };
}
