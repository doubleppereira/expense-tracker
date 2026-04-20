import { initializeApp } from "firebase/app";
import { getAuth, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const useExpenses = () => {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  
  const expenses = ref<Expense[]>([]);
  const user = ref(null);
  const loading = ref(true);

  interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    date: string;
    userId: string;
  }

  const addExpense = async (title: string, amount: number, category: string) => {
    if (!auth.currentUser) return;
    
    try {
      await addDoc(collection(db, "expenses"), {
        title,
        amount,
        category,
        date: new Date().toISOString(),
        userId: auth.currentUser.uid
      });
      
      await loadExpenses();
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const loadExpenses = async () => {
    if (!auth.currentUser) return;
    
    try {
      const q = query(collection(db, "expenses"), where("userId", "==", auth.currentUser.uid));
      const snapshot = await getDocs(q);
      expenses.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Expense[];
    } catch (error) {
      console.error("Error loading expenses:", error);
    }
  };

  const deleteExpense = async (id: string) => {
    try {
      await deleteDoc(doc(db, "expenses", id));
      await loadExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  return {
    expenses,
    user,
    loading,
    addExpense,
    loadExpenses,
    deleteExpense
  };
};
