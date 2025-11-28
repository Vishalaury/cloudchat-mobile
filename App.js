import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "./src/screens/LoginScreen";
import ChatScreen from "./src/screens/ChatScreen";
import RoomsScreen from "./src/screens/RoomsScreen";
import { connectWithToken, socket } from "./src/socket";

const Stack = createNativeStackNavigator();

export default function App() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function load() {
      const tok = await AsyncStorage.getItem("token");
      const usr = await AsyncStorage.getItem("user");

      if (tok && usr) {
        setToken(tok);
        setUser(JSON.parse(usr));
      }
    }
    load();
  }, []);

  function handleAuth(tok, usr) {
    setToken(tok);
    setUser(usr);

    AsyncStorage.setItem("token", tok);
    AsyncStorage.setItem("user", JSON.stringify(usr));

    connectWithToken(tok);
  }

  function logout() {
    socket.disconnect();
    setToken("");
    setUser(null);
    AsyncStorage.clear();
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token || !user ? (
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} onAuth={handleAuth} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Rooms">
              {(props) => (
                <RoomsScreen {...props} user={user} token={token} logout={logout} />
              )}
            </Stack.Screen>

            <Stack.Screen name="Chat">
              {(props) => <ChatScreen {...props} user={user} token={token} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
