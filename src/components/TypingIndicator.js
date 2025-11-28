import React from "react";
import { Text } from "react-native";

export default function TypingIndicator({ text }) {
  if (!text) return null;
  return <Text style={{ color: "#999", marginBottom: 5 }}>{text}</Text>;
}
