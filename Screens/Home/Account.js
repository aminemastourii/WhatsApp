import React, { useState } from 'react';
import {
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    TouchableHighlight,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import firebase from '../../Config';

export default function Account({ navigation }) {
    const database = firebase.database();
    const [isEditing, setIsEditing] = useState(false);

    const [name, setName] = useState('Amine Mastouri');
    const [email, setEmail] = useState('aminemastouri@gmail.com');
    const [phone, setPhone] = useState('+216 29 095 352');
    const [bio, setBio] = useState('Hi there...');

    const pseudo = '@mastouriamine';
    const accountSince = 'Member since November 2025';

    const toggleEdit = () => {
        setIsEditing((prev) => !prev);
    };


    return (
        <ImageBackground
            source={require('../../assets/background.png')}
            style={styles.bg}
            resizeMode="cover"
        >
            <StatusBar style="light" />
            <SafeAreaView style={styles.safe}>
                <View style={styles.container}>
                    <Text style={styles.headerTitle}>Account</Text>

                    <View style={styles.card}>
                        { }
                        <View style={styles.avatar}>
                            <Text style={styles.avatarInitial}>
                                {name && name[0] ? name[0].toUpperCase() : 'U'}
                            </Text>
                        </View>

                        { }
                        {isEditing ? (
                            <TextInput
                                style={[styles.input, styles.nameInput]}
                                value={name}
                                onChangeText={setName}
                                placeholder="Name"
                                placeholderTextColor="#9CA3AF"
                            />
                        ) : (
                            <Text style={styles.name}>{name}</Text>
                        )}

                        { }
                        <Text style={styles.pseudo}>{pseudo}</Text>

                        { }
                        {isEditing ? (
                            <TextInput
                                style={[styles.input]}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="Email"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        ) : (
                            <Text style={styles.textLine}>{email}</Text>
                        )}

                        { }
                        {isEditing ? (
                            <TextInput
                                style={[styles.input]}
                                value={phone}
                                onChangeText={setPhone}
                                placeholder="Phone"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="phone-pad"
                            />
                        ) : (
                            <Text style={styles.textLine}>{phone}</Text>
                        )}

                        { }
                        {isEditing ? (
                            <TextInput
                                style={[styles.input, styles.bioInput]}
                                value={bio}
                                onChangeText={setBio}
                                placeholder="Bio"
                                placeholderTextColor="#9CA3AF"
                                multiline
                            />
                        ) : (
                            <Text style={styles.bio}>{bio}</Text>
                        )}

                        <View style={styles.divider} />

                        <Text style={styles.memberSince}>{accountSince}</Text>
                    </View>

                    {/* Buttons */}
                    <TouchableOpacity style={styles.editButton} onPress={toggleEdit}>
                        <Text style={styles.editButtonText}>
                            {isEditing ? 'Save profile' : 'Edit profile'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={() => navigation.replace('Auth')}
                    >
                        <Text style={styles.logoutButtonText}>Logout</Text>
                    </TouchableOpacity>
                    <TouchableHighlight
                        onPress={() => {
                            const ref_all_account = database.ref().child("Accounts");
                            const key = ref_all_account.push().key;
                            const ref_account = ref_all_account.child(key);
                            ref_account.set({
                                name: name,
                                email: email,
                                phone: phone,
                                bio: bio
                            });
                        }}
                        activeOpacity={0.5}
                        underlayColor="#DDDDDD"

                    >
                        <View
                            style={{
                                backgroundColor: '#10B981',
                                paddingVertical: 10,
                                paddingHorizontal: 20,
                                borderRadius: 20,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Save profile</Text>
                        </View>
                    </TouchableHighlight>
                </View>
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
        paddingTop: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#F9FAFB',
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#F9F5EC',
        borderRadius: 24,
        paddingVertical: 24,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 25,
        elevation: 12,
        alignItems: 'center',
    },
    avatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    avatarInitial: {
        fontSize: 28,
        fontWeight: '700',
        color: '#4B5563',
    },
    name: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    pseudo: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 10,
    },
    textLine: {
        fontSize: 15,
        color: '#374151',
        marginBottom: 4,
    },
    bio: {
        fontSize: 14,
        color: '#4B5563',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 12,
    },
    memberSince: {
        fontSize: 13,
        color: '#9CA3AF',
        marginTop: 4,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#E5E7EB',
        marginTop: 12,
        marginBottom: 4,
    },
    input: {
        width: '100%',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        paddingVertical: 8,
        paddingHorizontal: 12,
        fontSize: 15,
        color: '#111827',
        backgroundColor: '#FFFFFF',
        marginBottom: 8,
    },
    nameInput: {
        fontWeight: '700',
    },
    bioInput: {
        minHeight: 60,
        textAlignVertical: 'top',
    },
    editButton: {
        marginTop: 20,
        backgroundColor: '#10B981',
        borderRadius: 18,
        paddingVertical: 12,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        marginTop: 10,
        backgroundColor: '#111827',
        borderRadius: 18,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#1F2937',
    },
    logoutButtonText: {
        color: '#E5E7EB',
        fontSize: 15,
        fontWeight: '500',
    },
});
