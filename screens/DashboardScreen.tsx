import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet } from 'react-native';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import EmployeeOverview from '../components/dashboard/EmployeeOverview';
import DepartmentsSection from '../components/dashboard/DepartmentsSection';
import DashboardInsights from '../components/dashboard/DashboardInsights';

type DashboardScreenProps = { onOpenProfile: () => void; onOpenReport: () => void; onOpenSettings: () => void };

export default function DashboardScreen({ onOpenProfile, onOpenReport, onOpenSettings }: DashboardScreenProps) {
  return <SafeAreaView style={styles.safeArea}><StatusBar barStyle="light-content" backgroundColor="#060806" /><ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}><DashboardHeader onOpenSettings={onOpenSettings} /><EmployeeOverview onViewProfile={onOpenProfile} /><DepartmentsSection /><DashboardInsights onViewReport={onOpenReport} /></ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ safeArea: { flex: 1, backgroundColor: '#060806' }, scrollContainer: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32, backgroundColor: '#060806' } });
