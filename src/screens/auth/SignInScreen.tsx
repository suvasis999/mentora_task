import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TextField from "../../components/TextField";
import ActionButton from "../../components/ActionButton";
import { AuthContext } from "../../context/AuthContext";

type Role = "parent" | "student" | "mentor";

type DemoUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
};

const demoUsers: DemoUser[] = [
  { id: 101, name: "Suvasis Samantaray", email: "suvasis@parent.com", password: "1234", role: "parent" },
  { id: 102, name: "Suvakanta Samantaray", email: "suvakanta@student.com", password: "1234", role: "student" },
  { id: 103, name: "Suvendu Samantaray", email: "suvendu@mentor.com", password: "1234", role: "mentor" },
];

export default function SignInScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

 const handleLogin = async () => {
  const user = demoUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    Alert.alert("Error", "Invalid credentials");
    return;
  }

  await login({
    id: user.id.toString(),
    name: user.name,
    role: user.role,
  });

  if (user.role === "parent") {
    navigation.replace("ParentHome");
  } else if (user.role === "student") {
    navigation.replace("StudentHome");
  } else if (user.role === "mentor") {
    navigation.replace("MentorHome");
  }
};

 const quickLogin = (user: any) => {
  setEmail(user.email);
  setPassword(user.password);
};
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent={false} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Welcome to Mentora</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <TextField placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <TextField placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

          <ActionButton label="Sign In" onPress={handleLogin} style={styles.button} />

          <Text style={styles.quickTitle}>Quick Login</Text>
          <View style={styles.quickContainer}>
  {demoUsers.map((user) => (
    <TouchableOpacity
      key={user.id}
      style={styles.quickButton}
      onPress={() => quickLogin(user)}
    >
      <Text style={styles.quickText}>{user.role.toUpperCase()}</Text>
    </TouchableOpacity>
  ))}
</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { flex: 1 },
  scrollContainer: { flexGrow: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 28, fontWeight: "700", color: "#1a1a1a", textAlign: "center", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#555", textAlign: "center", marginBottom: 24 },
  button: { marginTop: 20 },
  quickTitle: { fontSize: 16, color: "#555", textAlign: "center", marginTop: 30, marginBottom: 12 },
  quickContainer: { flexDirection: "row", justifyContent: "space-around" },
  quickButton: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  quickText: { color: "#fff", fontWeight: "600", fontSize: 14 },
});