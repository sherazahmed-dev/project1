import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const departments = [
  { name: 'Production', bg: 'rgba(182,255,57,0.16)', color: '#B6FF39' },
  { name: 'Wire Harness', bg: 'rgba(143,207,45,0.16)', color: '#8FCF2D' },
  { name: 'Quality', bg: 'rgba(214,255,156,0.14)', color: '#D6FF9C' },
  { name: 'Safety & Security', bg: 'rgba(182,255,57,0.10)', color: '#B6FF39' },
  { name: 'Dispatch', bg: 'rgba(255,255,255,0.10)', color: '#DDE9D7' },
  { name: 'Click for more', bg: 'rgba(255,255,255,0.07)', color: '#9CA79A' },
];

export default function DepartmentsSection() {
  return <><Text style={styles.sectionTitle}>Departments</Text><View style={styles.topicsGrid}>{departments.map((department) => <TouchableOpacity key={department.name} style={styles.topicCard} activeOpacity={0.75}><View style={[styles.topicIconContainer, { backgroundColor: department.bg }]}><TopicIcon color={department.color} /></View><Text style={styles.topicName} numberOfLines={2}>{department.name}</Text></TouchableOpacity>)}</View></>;
}

function TopicIcon({ color }: { color: string }) { return <View style={[styles.topicIcon, { borderColor: color }]}><View style={[styles.topicIconCenter, { backgroundColor: color }]} /></View>; }
const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#DDE9D7', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  topicsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 12 },
  topicCard: { backgroundColor: 'rgba(255,255,255,0.08)', width: (width - 60) / 3, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 4, alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: 'rgba(214,255,185,0.17)', elevation: 1 },
  topicIconContainer: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginBottom: 8 }, topicIcon: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, justifyContent: 'center', alignItems: 'center' }, topicIconCenter: { width: 6, height: 6, borderRadius: 3 }, topicName: { fontSize: 11, color: '#DDE9D7', fontWeight: 'bold', textAlign: 'center' },
});
