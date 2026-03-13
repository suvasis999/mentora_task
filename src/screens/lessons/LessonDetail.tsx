import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,

  StatusBar,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sessions } from "../../data/mockData";

export default function LessonDetail({ route, navigation }: any) {
  const { lessonId } = route.params;
  const lessonSessions = sessions.filter((s) => s.lessonId === lessonId);

  const renderSessionCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("SessionDetail", { sessionId: item.id })}
    >
      <Text style={styles.cardTitle}>{item.topic}</Text>
      <Text style={styles.cardSubtitle}>Date: {item.date}</Text>
      <Text style={styles.cardSummary} numberOfLines={2}>
        {item.summary}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />
      <View style={styles.container}>
        <Text style={styles.title}>Lesson Sessions</Text>

        <FlatList
          data={lessonSessions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderSessionCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 8 }}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No sessions available</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20, color: "#1a1a1a" },

  // Card styling
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  cardSubtitle: { fontSize: 14, color: "#555", marginBottom: 6 },
  cardSummary: { fontSize: 13, color: "#777" },

  emptyText: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#999" },
});