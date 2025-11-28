import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
} from "react-native";

import { fetchRooms } from "../api/auth";
import { socket } from "../socket";

export default function RoomsScreen({ navigation, user, logout }) {
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState("");

  useEffect(() => {
    fetchRooms().then(setRooms);

    socket.on("roomsUpdated", setRooms);

    return () => socket.off("roomsUpdated", setRooms);
  }, []);

  // delete room
  async function deleteRoom(name) {
    try {
      const res = await fetch(
        `https://real-time-chat-backend-2-dw7c.onrender.com/rooms/${name}`,
        { method: "DELETE" }
      );
      const data = await res.json().catch(() => ({}));

      if (data.error) return alert(data.error);
    } catch (e) {
      alert("Cannot delete room");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>CloudChat Rooms</Text>

      <ScrollView style={{ flex: 1 }}>
        {rooms.map((r) => (
          <View key={r} style={styles.roomRow}>
            <TouchableOpacity
              style={styles.roomBtn}
              onPress={() => navigation.navigate("Chat", { room: r })}
            >
              <Text style={styles.roomText}>#{r}</Text>
            </TouchableOpacity>

            {/* user-created rooms ko delete karne ka button */}
            {!["main", "chill", "fun", "work"].includes(r) && (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteRoom(r)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={{ marginTop: 20 }}>
        <TextInput
          style={styles.input}
          placeholder="New room name"
          placeholderTextColor="#999"
          value={newRoom}
          onChangeText={setNewRoom}
        />

        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => {
            const name = newRoom.trim();
            if (!name) return;

            socket.emit("createRoom", name, (res) => {
              if (res?.error) return alert(res.error);

              setNewRoom("");
              navigation.navigate("Chat", { room: name });
            });
          }}
        >
          <Text style={styles.createText}>Create Room</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0c10",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  roomRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  roomBtn: {
    flex: 1,
    backgroundColor: "#1d212b",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
  },
  roomText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  deleteBtn: {
    marginLeft: 10,
    backgroundColor: "#ff4d4d33",
    padding: 10,
    borderRadius: 8,
  },
  deleteText: { color: "#ff6b6b", fontWeight: "600" },
  input: {
    height: 46,
    backgroundColor: "#111",
    borderColor: "#333",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: "#fff",
    marginBottom: 10,
  },
  createBtn: {
    backgroundColor: "#4f6df5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  createText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  logoutBtn: {
    backgroundColor: "#ff4d4d",
    padding: 12,
    borderRadius: 8,
  },
  logoutText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
