import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthContext } from "../../context/AuthContext";
import { studentsByParent } from "../../data/mockData";
import ActionButton from "../../components/ActionButton";

export default function MentorHome({ navigation }: any) {
  const { logout } = useContext(AuthContext);

  const renderStudent = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("LessonList", { studentId: item.id })
      }
    >
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>Age: {item.age}</Text>
      <Text style={styles.viewText}>View Lessons →</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />

      <View style={styles.container}>
        <Text style={styles.title}>Mentor Dashboard</Text>
        <Text style={styles.sectionTitle}>My Students</Text>

        <FlatList
          data={studentsByParent}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderStudent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        />

        <ActionButton label="Logout" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { flex: 1, padding: 20 },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 2,
  },

  viewText: {
    marginTop: 6,
    fontSize: 13,
    color: "#4b7bec",
    fontWeight: "500",
  },
});