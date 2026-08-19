import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CompanyLogo } from './Branding';

const BellIcon = () => (
  <View style={styles.bellIcon}>
    <View style={styles.bellTop} />
    <View style={styles.bellBase} />
    <View style={styles.bellClapper} />
  </View>
);

export default function DashboardHeader({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.greetingArea}>
        <CompanyLogo size={42} />
        <View>
          <Text style={styles.greetingText}>Good Morning</Text>
          <Text style={styles.nameText}>Sheraz Ali</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.notificationButton} activeOpacity={0.8} onPress={onOpenSettings}>
        <Text style={styles.settingsIcon}>⚙</Text>
        <View style={styles.notificationBadge} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(214,255,185,0.12)' },

  greetingArea: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  greetingText: { fontSize: 13, color: '#9CA79A', fontWeight: '500', marginBottom: 2 },
  
  nameText: { fontSize: 22, fontWeight: 'bold', color: '#F6FAF2' },
  notificationButton: { width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.09)', borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(214,255,185,0.22)' },
  notificationBadge: { position: 'absolute', top: 11, right: 12, width: 8, height: 8, backgroundColor: '#EF4444', borderRadius: 4, borderWidth: 1.5, borderColor: '#FFFFFF' },
  settingsIcon: { color: '#B6FF39', fontSize: 22, fontWeight: '700' },
  bellIcon: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  bellTop: { width: 12, height: 12, borderWidth: 2, borderColor: '#1E293B', borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomWidth: 0 },
  bellBase: { width: 16, height: 2, backgroundColor: '#1E293B', borderRadius: 1 },
  bellClapper: { width: 4, height: 3, backgroundColor: '#1E293B', borderBottomLeftRadius: 2, borderBottomRightRadius: 2, marginTop: 1 },
});
