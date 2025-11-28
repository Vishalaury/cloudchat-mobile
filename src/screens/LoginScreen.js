import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { loginUser, registerUser } from "../api/auth";

export default function LoginScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setErr("");
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await loginUser(username.trim(), password);
        onAuth(res.token, res.user);
      } else {
        const res = await registerUser(username.trim(), password, email);
        setMode("login");
        setErr("Account created. Please login.");
      }
    } catch (e) {
      setErr(e.message);
    }
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          {mode === "login" ? "Welcome back" : "Create account"}
        </Text>

        <Text style={styles.sub}>
          {mode === "login" ? "Sign in to continue" : "Join and start chatting"}
        </Text>

        {err ? <Text style={styles.error}>{err}</Text> : null}

        {mode === "register" && (
          <TextInput
            placeholder="Email (optional)"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        )}

        <TextInput
          placeholder="Username"
          placeholderTextColor="#999"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.btnPrimary} onPress={submit}>
          <Text style={styles.btnText}>
            {loading ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMode(mode === "login" ? "register" : "login")}>
          <Text style={styles.switch}>
            {mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0c10", justifyContent: "center", padding: 20 },
  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 25,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  title: { fontSize: 26, color: "#fff", fontWeight: "bold" },
  sub: { color: "#9aa0a6", marginBottom: 15 },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    color: "#fff",
    backgroundColor: "#111",
  },
  btnPrimary: {
    backgroundColor: "#4f6df5",
    height: 46,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  switch: { color: "#4f6df5", textAlign: "center", marginTop: 14 },
  error: { color: "#ff6b6b", marginBottom: 10, fontSize: 13 },
});
