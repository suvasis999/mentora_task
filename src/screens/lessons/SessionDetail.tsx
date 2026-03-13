import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import { sessions } from "../../data/mockData";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SessionDetail({ route }: any) {
  const { sessionId } = route.params;
  const session = sessions.find((s) => s.id === sessionId);

  if (!session)
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />
        <Text style={styles.notFound}>Session not found</Text>
      </SafeAreaView>
    );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.topic}>{session.topic}</Text>
          <Text style={styles.date}>Date: {session.date}</Text>
          <Text style={styles.summary}>{session.summary}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { padding: 20, paddingBottom: 40 },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  topic: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  date: { fontSize: 14, color: "#555", marginBottom: 12 },
  summary: { fontSize: 16, color: "#333", lineHeight: 22 },

  notFound: {
    fontSize: 18,
    color: "red",
    textAlign: "center",
    marginTop: 50,
  },
});