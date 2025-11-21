import React, { useState } from 'react';
import {
    Alert,
    BackHandler,
    Image,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import firebase from '../Config';

export default function Auth({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const auth = firebase.auth();

    const handleSignIn = () => {
        if (!email || !password) {
            Alert.alert('Missing info', 'Please fill email and password.');
            return;
        }

        auth
            .signInWithEmailAndPassword(email.trim(), password)
            .then(() => {
                const uid = auth.currentUser?.uid;
                navigation.replace('Home', { currentUser: uid });
            })
            .catch((err) => {
                Alert.alert('Login error', err.message);
            });
    };

    return (
        <ImageBackground
            source={require('../assets/background.png')}
            style={styles.bg}
            resizeMode="cover"
        >
            <StatusBar style="light" />
            <SafeAreaView style={styles.safe}>
                <KeyboardAvoidingView
                    style={styles.safe}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                >
                    <View style={styles.container}>
                        {/* Logo */}
                        <View style={styles.logoWrapper}>
                            <Image
                                source={require('../assets/icon.png')}
                                style={styles.logo}
                            />
                        </View>

                        {/* Title */}
                        <Text style={styles.title}>Sign In</Text>

                        {/* Card */}
                        <View style={styles.card}>
                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                placeholderTextColor="#9CA3AF"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />

                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleSignIn}
                            >
                                <Text style={styles.primaryButtonText}>Sign In</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={() => BackHandler.exitApp()}
                            >
                                <Text style={styles.secondaryButtonText}>Exit</Text>
                            </TouchableOpacity>

                            {/* Lien vers CreateUser */}
                            <View style={styles.signupRow}>
                                <Text style={styles.signupText}>
                                    Don&apos;t have an account?
                                </Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Create')}
                                >
                                    {/* adapte le nom de route si besoin */}
                                    <Text style={styles.signupLink}> Sign up</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    bg: {
        flex: 1,
    },
    safe: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    logoWrapper: {
        alignItems: 'center',
        marginBottom: 16,
    },
    logo: {
        width: 72,
        height: 72,
        borderRadius: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#F9FAFB',
        textAlign: 'center',
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#111827',
        borderRadius: 24,
        paddingVertical: 20,
        paddingHorizontal: 18,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 24,
        elevation: 10,
    },
    input: {
        backgroundColor: '#F9F5EC',
        borderRadius: 18,
        paddingVertical: 10,
        paddingHorizontal: 14,
        fontSize: 16,
        color: '#111827',
        marginBottom: 12,
    },
    primaryButton: {
        marginTop: 6,
        backgroundColor: '#10B981',
        borderRadius: 18,
        paddingVertical: 12,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        marginTop: 10,
        backgroundColor: '#111827',
        borderRadius: 18,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#1F2937',
    },
    secondaryButtonText: {
        color: '#E5E7EB',
        fontSize: 15,
        fontWeight: '500',
    },
    signupRow: {
        marginTop: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signupText: {
        color: '#9CA3AF',
        fontSize: 14,
    },
    signupLink: {
        color: '#10B981',
        fontSize: 14,
        fontWeight: '600',
    },
});
