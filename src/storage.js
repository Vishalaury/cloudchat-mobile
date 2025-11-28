import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveToken(t) {
  await AsyncStorage.setItem("token", t);
}

export async function getToken() {
  return await AsyncStorage.getItem("token");
}

export async function saveUser(u) {
  await AsyncStorage.setItem("user", JSON.stringify(u));
}

export async function getUser() {
  const u = await AsyncStorage.getItem("user");
  return u ? JSON.parse(u) : null;
}

export async function logoutStorage() {
  await AsyncStorage.removeItem("token");
  await AsyncStorage.removeItem("user");
}
