import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const COMPANY_LOGO_URL = 'https://dummyimage.com/256x256/10180d/b6ff39.png&text=P';
export const SHERAZ_PROFILE_PHOTO_URL = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=85';

export function CompanyLogo({ size = 48, showName = false }: { size?: number; showName?: boolean }) {
  return (
    <View style={styles.brandRow}>
      <View style={[styles.logoShell, { width: size, height: size, borderRadius: size / 3 }]}>
        <Text style={[styles.logoFallback, { fontSize: size * 0.48 }]}>P</Text>
        <Image source={{ uri: COMPANY_LOGO_URL }} style={[styles.logoImage, { width: size, height: size, borderRadius: size / 3 }]} resizeMode="cover" />
      </View>
      {showName && <View><Text style={styles.companyName}>PROCON</Text><Text style={styles.companyType}>ENGINEERING ERP</Text></View>}
    </View>
  );
}

export function SherazPhoto({ size = 64 }: { size?: number }) {
  return (
    <View style={[styles.photoShell, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.photoFallback, { fontSize: size * 0.3 }]}>SA</Text>
      <Image source={{ uri: SHERAZ_PROFILE_PHOTO_URL }} style={{ width: size, height: size, borderRadius: size / 2 }} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoShell: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#B6FF39', overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)' },
  logoImage: { position: 'absolute' }, logoFallback: { color: '#080A08', fontWeight: '900' },
  companyName: { color: '#F6FAF2', fontSize: 14, fontWeight: '900', letterSpacing: 1.3 }, companyType: { color: '#9CA79A', fontSize: 8, fontWeight: '700', letterSpacing: 1.1, marginTop: 2 },
  photoShell: { overflow: 'hidden', backgroundColor: '#B6FF39', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#D6FF9C' }, photoFallback: { color: '#080A08', fontWeight: '900', position: 'absolute' },
});
