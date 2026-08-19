import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SherazPhoto } from './Branding';

type EmployeeOverviewProps = { onViewProfile: () => void };

export default function EmployeeOverview({ onViewProfile }: EmployeeOverviewProps) {
  return (
    <>
      <View style={styles.profileCard}>
        <View style={styles.profileCardHeader}>
          <View style={styles.avatarContainer}><SherazPhoto size={64} /></View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Sheraz Ali</Text>
            <Text style={styles.profileRole}>ADMIN Procon Engineering</Text>
            <View style={styles.statusContainer}><View style={styles.statusDot} /><Text style={styles.statusText}>System Online</Text></View>
          </View>
        </View>
        <TouchableOpacity style={styles.viewProfileButton} activeOpacity={0.85} onPress={onViewProfile}>
          <Text style={styles.viewProfileText}>View Profile</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Employee info</Text>
      <View style={styles.progressContainer}>
        <Metric value="60" label="Production" color="#B6FF39" />
        <Metric value="25" label="Quality" color="#D6FF9C" />
        <Metric value="40" label="Dispatch" color="#8FCF2D" />
      </View>
    </>
  );
}

function Metric({ value, label, color }: { value: string; label: string; color: string }) {
  return <View style={styles.progressBox}><Text style={[styles.progressNumber, { color }]}>{value}</Text><Text style={styles.progressLabel}>{label}</Text></View>;
}

const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  profileCard: { backgroundColor: 'rgba(182,255,57,0.14)', borderRadius: 24, padding: 20, marginBottom: 24, elevation: 4, shadowColor: '#B6FF39', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, borderWidth: 1, borderColor: 'rgba(182,255,57,0.34)' },
  profileCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  avatarContainer: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#080A08' },
  profileInfo: { flex: 1 }, profileName: { fontSize: 18, fontWeight: 'bold', color: '#F6FAF2', marginBottom: 2 },
  profileRole: { fontSize: 12, color: '#C8D4C3', fontWeight: '600', opacity: 0.8, marginBottom: 6 },
  statusContainer: { flexDirection: 'row', alignItems: 'center' }, statusDot: { width: 7, height: 7, backgroundColor: '#B6FF39', borderRadius: 3.5, marginRight: 6 }, statusText: { fontSize: 11, color: '#DDE9D7', fontWeight: 'bold' },
  viewProfileButton: { backgroundColor: '#B6FF39', borderRadius: 14, paddingVertical: 12, alignItems: 'center' }, viewProfileText: { color: '#080A08', fontSize: 13, fontWeight: 'bold' },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#DDE9D7', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  progressContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  progressBox: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18, width: (width - 60) / 3, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(214,255,185,0.17)', elevation: 1 },
  progressNumber: { fontSize: 24, fontWeight: 'bold', marginBottom: 2 }, progressLabel: { fontSize: 10, color: '#9CA79A', fontWeight: 'bold', textTransform: 'uppercase' },
});
