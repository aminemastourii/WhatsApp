import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import List from './Home/List';
import Groups from './Home/Groups';
import Account from './Home/Account';

const Tab = createBottomTabNavigator();

export default function Home() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                // HEADER (haut)
                headerStyle: {
                    backgroundColor: '#050816',
                },
                headerTintColor: '#F9FAFB',
                headerTitleStyle: {
                    fontWeight: '700',
                },
                headerShadowVisible: false,

                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: '#050816',
                    borderTopWidth: 0,
                    elevation: 8,

                    left: 16,
                    right: 16,
                    bottom: 50,
                    height: 60,
                    borderRadius: 30,
                    paddingBottom: 6,
                },
                tabBarActiveTintColor: '#10B981',
                tabBarInactiveTintColor: '#9CA3AF',
                tabBarLabelStyle: {
                    fontSize: 11,
                },

                // ICÔNES
                tabBarIcon: ({ color, size, focused }) => {
                    let iconName;

                    if (route.name === 'List') {
                        iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Groups') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Account') {
                        iconName = focused ? 'person-circle' : 'person-circle-outline';
                    }

                    return <Ionicons name={iconName} size={22} color={color} />;
                },
            })}
        >
            <Tab.Screen name="List" component={List} />
            <Tab.Screen name="Groups" component={Groups} />
            <Tab.Screen name="Account" component={Account} />
        </Tab.Navigator>
    );
}
