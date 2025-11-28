import React, { useEffect, useRef } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function MessageList({ messages, me }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <ScrollView ref={ref} style={styles.list}>
      {messages.map((m, i) => (
        <View
          key={i}
          style={[
            styles.msg,
            m.username === me ? styles.me : styles.other,
          ]}
        >
          <Text style={styles.user}>{m.username}</Text>
          <Text style={styles.text}>{m.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, marginVertical: 10 },
  msg: {
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
    maxWidth: "80%",
  },
  me: {
    backgroundColor: "#4f6df5",
    alignSelf: "flex-end",
  },
  other: {
    backgroundColor: "#1d212b",
    alignSelf: "flex-start",
  },
  user: { color: "#ccc", fontSize: 13 },
  text: { color: "#fff", fontSize: 16 },
});
