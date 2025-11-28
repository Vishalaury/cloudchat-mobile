import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

import { socket } from "../socket";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import OnlineUsersList from "../components/OnlineUsersList";
import TypingIndicator from "../components/TypingIndicator";

export default function ChatScreen({ route, user }) {
  const { room } = route.params;

  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState(new Set());

  useEffect(() => {
    socket.emit("joinRoom", { room, username: user.username });

    socket.on("chatHistory", (hist) => setMessages(hist || []));
    socket.on("onlineUsers", (list) => setOnlineUsers(list || []));
    socket.on("chatMessage", (msg) => setMessages((p) => [...p, msg]));

    socket.on("typing", ({ username, isTyping }) => {
      setTypingUsers((prev) => {
        const next = new Set(prev);
        isTyping ? next.add(username) : next.delete(username);
        return next;
      });
    });

    return () => {
      socket.off("chatHistory");
      socket.off("onlineUsers");
      socket.off("chatMessage");
      socket.off("typing");
    };
  }, []);

  const typingText = useMemo(() => {
    const arr = [...typingUsers].filter((u) => u !== user.username);
    if (!arr.length) return "";
    if (arr.length === 1) return `${arr[0]} is typing...`;
    return `${arr.join(", ")} typing...`;
  }, [typingUsers]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Room: #{room}</Text>

      <OnlineUsersList users={onlineUsers} />

      <MessageList messages={messages} me={user.username} />

      <TypingIndicator text={typingText} />

      <MessageInput
        onTyping={(is) =>
          socket.emit("typing", {
            room,
            username: user.username,
            isTyping: is,
          })
        }
        onSend={(text) =>
          socket.emit("chatMessage", {
            room,
            username: user.username,
            text,
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0c10", padding: 12 },
  header: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
});
