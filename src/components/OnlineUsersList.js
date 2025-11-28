import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OnlineUsersList({ users }) {
  return (
    <View style={{ marginBottom: 10 }}>
      {users.map((u) => (
        <View key={u} style={styles.item}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{u.charAt(0).toUpperCase()}</Text>
          </View>

          <View>
            <Text style={styles.name}>{u}</Text>
            <Text style={styles.status}>🟢 Online</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 34,
    height: 34,
    backgroundColor: "#4f6df5",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "700" },
  name: { color: "#fff", fontWeight: "600" },
  status: { color: "#aaa", fontSize: 12 },
});
