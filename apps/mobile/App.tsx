import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Expense, Medication } from '@planner/shared';

export default function App() {
  const [activeTab, setActiveTab] = useState<'finance' | 'health'>('finance');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.appTitle}>Finance & Health Hub</Text>
        <Text style={styles.appSubtitle}>Offline-First Mobile Companion</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'finance' && styles.tabButtonActiveFinance]}
          onPress={() => setActiveTab('finance')}
        >
          <Text style={[styles.tabText, activeTab === 'finance' && styles.tabTextActive]}>Expenses</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'health' && styles.tabButtonActiveHealth]}
          onPress={() => setActiveTab('health')}
        >
          <Text style={[styles.tabText, activeTab === 'health' && styles.tabTextActive]}>Medications</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'finance' ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Daily Expense Summary</Text>
            <Text style={styles.cardValue}>$0.00</Text>
            <Text style={styles.cardDescription}>All transactions remain strictly inside local mobile storage.</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Today's Medication Routine</Text>
            <Text style={styles.cardValue}>0 Scheduled</Text>
            <Text style={styles.cardDescription}>Local notifications alert you on time without transmitting health records.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  appSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#ffffff',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
    marginHorizontal: 4,
  },
  tabButtonActiveFinance: {
    backgroundColor: '#10b981',
  },
  tabButtonActiveHealth: {
    backgroundColor: '#3b82f6',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  cardValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginVertical: 8,
  },
  cardDescription: {
    fontSize: 12,
    color: '#94a3b8',
    lineHeight: 18,
  },
});
