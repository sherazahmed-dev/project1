import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardInsights({ onViewReport }: { onViewReport: () => void }) {
  return (
    <>
      <Text style={styles.sectionTitle}>Total Monthly PERFORMANCE</Text>
      <View style={styles.continueCard}>
        <View style={styles.continueHeader}><View style={styles.continueIconContainer}><TrendingUpIcon color="#B6FF39" /></View><View style={styles.continueInfo}><Text style={styles.continueTitle}>Performance Scale</Text><Text style={styles.continueSubtitle}>75% increase in performance</Text></View></View>
        <View style={styles.progressBarBackground}><View style={styles.progressBarFill} /></View>
        <View style={styles.progressDetails}><Text style={styles.progressPercentage}>75% Scaled Up</Text><Text style={styles.progressTime}>Updated Just Now</Text></View>
        <TouchableOpacity style={styles.continueButton} activeOpacity={0.85} onPress={onViewReport}><Text style={styles.continueButtonText}>Click to view detail report</Text></TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Activities</Text>
      <View style={styles.activitiesContainer}>
        <Activity title="EM-1103 machine fault occured" description="maintainance required" time="10m" icon={<AlertIcon color="#B6FF39" />} background="#fef5ef" descriptionColor="#B6FF39" />
        <View style={styles.activityDivider} />
        <Activity title="Audit going on" description="12 departement of 30 departements" time="1h" icon={<ClipboardIcon color="#D6FF9C" />} background="#ebf4fe" />
      </View>
    </>
  );
}

function Activity({ title, description, time, icon, background, descriptionColor }: { title: string; description: string; time: string; icon: React.ReactNode; background: string; descriptionColor?: string }) {
  return <View style={styles.activityItem}><View style={[styles.activityIconBg, { backgroundColor: background }]}>{icon}</View><View style={styles.activityInfo}><Text style={styles.activityTitle}>{title}</Text><Text style={[styles.activityDesc, descriptionColor ? { color: descriptionColor } : undefined]}>{description}</Text></View><Text style={styles.activityTime}>{time}</Text></View>;
}

function TrendingUpIcon({ color }: { color: string }) { return <View style={styles.trendingIcon}><View style={[styles.trendingArrow, { borderColor: color }]} /><View style={[styles.trendingLine, { backgroundColor: color }]} /></View>; }
function AlertIcon({ color }: { color: string }) { return <View style={styles.alertIcon}><View style={[styles.alertShape, { borderColor: color }]} /><View style={[styles.alertLine, { backgroundColor: color }]} /><View style={[styles.alertDot, { backgroundColor: color }]} /></View>; }
function ClipboardIcon({ color }: { color: string }) { return <View style={[styles.clipboardIcon, { borderColor: color }]}><View style={[styles.clipboardTop, { backgroundColor: color }]} /><View style={[styles.clipboardLine, { backgroundColor: color }]} /><View style={[styles.clipboardLine, { backgroundColor: color }]} /></View>; }

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#DDE9D7', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  continueCard: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 20, padding: 16, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(214,255,185,0.17)', elevation: 2 }, continueHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 }, continueIconContainer: { width: 48, height: 48, backgroundColor: 'rgba(182,255,57,0.14)', borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 }, continueInfo: { flex: 1 }, continueTitle: { fontSize: 14, fontWeight: 'bold', color: '#F6FAF2', marginBottom: 2 }, continueSubtitle: { fontSize: 11, color: '#9CA79A' },
  progressBarBackground: { height: 8, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 4, marginBottom: 8 }, progressBarFill: { height: 8, backgroundColor: '#B6FF39', borderRadius: 4, width: '75%' }, progressDetails: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }, progressPercentage: { fontSize: 11, color: '#B6FF39', fontWeight: 'bold' }, progressTime: { fontSize: 11, color: '#9CA79A', fontWeight: '500' }, continueButton: { backgroundColor: '#B6FF39', borderRadius: 14, paddingVertical: 12, alignItems: 'center' }, continueButtonText: { color: '#080A08', fontSize: 13, fontWeight: 'bold' },
  activitiesContainer: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 20, padding: 16, borderWidth: 1, borderColor: 'rgba(214,255,185,0.17)', elevation: 2 }, activityItem: { flexDirection: 'row', alignItems: 'center' }, activityIconBg: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 }, activityInfo: { flex: 1 }, activityTitle: { fontSize: 13, fontWeight: 'bold', color: '#F6FAF2', marginBottom: 2 }, activityDesc: { fontSize: 11, color: '#9CA79A' }, activityTime: { fontSize: 11, color: '#9CA79A', fontWeight: '600' }, activityDivider: { height: 1, backgroundColor: 'rgba(214,255,185,0.14)', marginVertical: 12 },
  trendingIcon: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }, trendingArrow: { width: 12, height: 12, borderTopWidth: 3, borderRightWidth: 3, transform: [{ rotate: '-45deg' }], marginTop: 4 }, trendingLine: { width: 3, height: 16, position: 'absolute' },
  alertIcon: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }, alertShape: { width: 16, height: 16, borderBottomWidth: 2, borderLeftWidth: 2, transform: [{ rotate: '-45deg' }], marginBottom: -4 }, alertLine: { width: 2, height: 6, position: 'absolute', top: 6 }, alertDot: { width: 2, height: 2, position: 'absolute', bottom: 4 },
  clipboardIcon: { width: 16, height: 20, borderWidth: 2, borderRadius: 3, alignItems: 'center', paddingTop: 2 }, clipboardTop: { width: 8, height: 2, position: 'absolute', top: -1 }, clipboardLine: { width: 8, height: 2, marginTop: 4 },
});
