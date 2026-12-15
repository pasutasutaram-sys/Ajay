import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import MapScreen from './screens/MapScreen';
import QuestScreen from './screens/QuestScreen';
import ProfileScreen from './screens/ProfileScreen';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ user, setUser, xp, level, addXP }) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Map">
        {(props) => <MapScreen {...props} xp={xp} level={level} addXP={addXP} />}
      </Tab.Screen>

      <Tab.Screen name="Quest">
        {(props) => <QuestScreen {...props} xp={xp} level={level} addXP={addXP} />}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {(props) => (
          <ProfileScreen
            {...props}
            user={user}
            xp={xp}
            level={level}
            setUser={setUser}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [xp, setXP] = useState(0);
  const [level, setLevel] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const u = await AsyncStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
      setLoading(false);
    };
    load();
  }, []);

  const addXP = (amount) => {
    let newXP = xp + amount;
    let newLevel = level;

    if (newXP >= 100) {
      newXP -= 100;
      newLevel++;
    }

    setXP(newXP);
    setLevel(newLevel);
  };

  if (loading) return null;

  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {user ? (
            <Stack.Screen name="Main">
              {(props) => (
                <MainTabs
                  {...props}
                  user={user}
                  setUser={setUser}
                  xp={xp}
                  level={level}
                  addXP={addXP}
                />
              )}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="Login">
                {(props) => <LoginScreen {...props} setUser={setUser} />}
              </Stack.Screen>
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}