import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CompanyLogo } from '../../components/Branding';
import { styles } from './LoginScreen.styles';

export default function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const submit = () => { if (username.trim() === 'sheraz' && password === 'sheraz123') { setError(''); onLogin(); } else setError('Invalid username or password. Please try again.'); };
  return <SafeAreaView style={styles.safeArea}><StatusBar barStyle="light-content" backgroundColor="#060806" /><View style={styles.glow} /><ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled"><CompanyLogo size={66} showName /><Text style={styles.title}>Welcome back</Text><Text style={styles.subtitle}>Sign in to your Procon ERP workspace</Text><View style={styles.card}><Text style={styles.label}>Username</Text><TextInput style={styles.input} value={username} onChangeText={(value) => { setUsername(value); setError(''); }} placeholder="Enter username" placeholderTextColor="#7B8679" autoCapitalize="none" /><Text style={styles.label}>Password</Text><TextInput style={styles.input} value={password} onChangeText={(value) => { setPassword(value); setError(''); }} placeholder="Enter password" placeholderTextColor="#7B8679" secureTextEntry onSubmitEditing={submit} />{!!error && <Text style={styles.error}>{error}</Text>}<TouchableOpacity style={styles.button} onPress={submit}><Text style={styles.buttonText}>Sign in</Text></TouchableOpacity></View><Text style={styles.footer}>SECURE ERP ACCESS</Text></ScrollView></SafeAreaView>;
}
