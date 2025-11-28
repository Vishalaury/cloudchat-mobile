import React, { useState, useRef, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

export default function MessageInput({ onSend, onTyping }) {
  const [text, setText] = useState("");
  const typingRef = useRef(null);

  useEffect(() => {
    if (!onTyping) return;

    if (typingRef.current) clearTimeout(typingRef.current);

    onTyping(true);

    typingRef.current = setTimeout(() => onTyping(false), 800);

    return () => clearTimeout(typingRef.current);
  }, [text]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Type a message..."
        placeholderTextColor="#999"
        style={styles.input}
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          if (!text.trim()) return;
          onSend(text.trim());
          setText("");
        }}
      >
        <Text style={styles.btnText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    height: 46,
    backgroundColor: "#111",
    borderRadius: 10,
    paddingHorizontal: 12,
    color: "#fff",
  },
  btn: {
    backgroundColor: "#4f6df5",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
