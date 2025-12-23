import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './config';

// Add order to Firestore
export const addOrder = async (orderData) => {
  try {
    const ordersRef = collection(db, 'orders');
    const docRef = await addDoc(ordersRef, {
      ...orderData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get all orders
export const getOrders = async (userId = null) => {
  try {
    const ordersRef = collection(db, 'orders');
    let q = ordersRef;
    
    if (userId) {
      q = query(ordersRef, where('userId', '==', userId));
    }
    
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, orders };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Add feedback to Firestore
export const addFeedback = async (feedbackData) => {
  try {
    const feedbackRef = collection(db, 'feedback');
    const docRef = await addDoc(feedbackRef, {
      ...feedbackData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get all feedback
export const getFeedback = async () => {
  try {
    const feedbackRef = collection(db, 'feedback');
    const querySnapshot = await getDocs(feedbackRef);
    const feedback = [];
    querySnapshot.forEach((doc) => {
      feedback.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, feedback };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Add contact message
export const addContactMessage = async (messageData) => {
  try {
    const contactRef = collection(db, 'contacts');
    const docRef = await addDoc(contactRef, {
      ...messageData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
