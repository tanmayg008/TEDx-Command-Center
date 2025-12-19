// 1. THIS IMPORT MUST BE AT THE VERY TOP
import 'react-native-get-random-values'; 

import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, Text, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { GiftedChat } from 'react-native-gifted-chat';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, orderBy, query, onSnapshot, serverTimestamp } from 'firebase/firestore';

// =========================================================
// 👇 YOUR SPECIFIC FIREBASE KEYS ARE PRE-FILLED HERE 👇
// =========================================================

const firebaseConfig = {
  apiKey: "AIzaSyD98LJZewQfVSoYLHPyXEmxUfFOqFGVrno",
  authDomain: "tedxmmcoe-4c31a.firebaseapp.com",
  projectId: "tedxmmcoe-4c31a",
  storageBucket: "tedxmmcoe-4c31a.firebasestorage.app",
  messagingSenderId: "200308123992",
  appId: "1:200308123992:web:5af8d044f9e21866efdd2d",
  measurementId: "G-M1XJ1GKYD5"
};

// =========================================================
// 👆 KEYS ARE SET. DO NOT CHANGE. 👆
// =========================================================

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getFirestore(app);

export default function App() {
  const [messages, setMessages] = useState([]);
  const [channel, setChannel] = useState('alerts'); // Default to Alerts channel

  // DEFINING YOUR CHANNELS
  // This list creates the scrollable buttons at the top
  const channels = [
    { id: 'alerts', label: '🚨 ALERTS', color: '#ff0000' }, // Bright Red for Emergency
    { id: 'stage_ops', label: '🎤 Stage', color: '#e62b1e' }, // TEDx Red
    { id: 'guest_1', label: '👤 G1', color: '#333' },
    { id: 'guest_2', label: '👤 G2', color: '#333' },
    { id: 'guest_3', label: '👤 G3', color: '#333' },
    { id: 'guest_4', label: '👤 G4', color: '#333' },
    { id: 'guest_5', label: '👤 G5', color: '#333' },
    { id: 'guest_6', label: '👤 G6', color: '#333' },
  ];

  // 1. LISTEN FOR MESSAGES (Real-time)
  useEffect(() => {
    // This connects to: database -> channels -> (current_channel) -> messages
    const collectionRef = collection(database, 'channels', channel, 'messages');
    const q = query(collectionRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, querySnapshot => {
      setMessages(
        querySnapshot.docs.map(doc => ({
          _id: doc.id,
          createdAt: doc.data().createdAt?.toDate(),
          text: doc.data().text,
          user: doc.data().user,
        }))
      );
    });
    return () => unsubscribe();
  }, [channel]);

  // 2. SEND MESSAGE
  const onSend = useCallback((messages = []) => {
    const { _id, createdAt, text, user } = messages[0];
    addDoc(collection(database, 'channels', channel, 'messages'), {
      _id,
      createdAt: serverTimestamp(),
      text,
      user
    });
  }, [channel]);

  // 3. THE UI
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER SECTION (Now Scrollable) */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TEDx Command Center</Text>
        
        <View style={{ height: 50 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
            {channels.map((ch) => (
              <TouchableOpacity 
                key={ch.id}
                onPress={() => setChannel(ch.id)} 
                style={[
                  styles.pill, 
                  channel === ch.id && { backgroundColor: ch.color } // Change color if active
                ]}>
                <Text style={[
                  styles.pillText, 
                  channel === ch.id && styles.activePillText
                ]}>
                  {ch.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* CHAT SECTION */}
      <GiftedChat
        messages={messages}
        onSend={messages => onSend(messages)}
        user={{
          _id: 1, // Change this ID for different phones (e.g. 2 for Guest 1 Coordinator)
          name: 'Chief of Staff', // Change name here
        }}
      />
    </SafeAreaView>
  );
}

// 4. STYLES
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { paddingVertical: 15, paddingTop: 40, backgroundColor: 'white', borderBottomWidth: 1, borderColor: '#ddd' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15, marginBottom: 15, color: 'black' },
  scrollContainer: { paddingHorizontal: 15, gap: 8 }, // Adds spacing between buttons
  pill: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 25, backgroundColor: '#eee', justifyContent: 'center' },
  pillText: { color: 'black', fontWeight: '600', fontSize: 14 },
  activePillText: { color: 'white', fontWeight: 'bold' }
});