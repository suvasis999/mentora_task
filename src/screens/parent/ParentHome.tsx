import React, { useContext, useState } from "react";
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
import { studentsByParent, lessons } from "../../data/mockData";

export default function ParentHome({ navigation }: any) {
  const { logout } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState<"students" | "lessons">("students");

  // ⭐ Students state instead of static data
  const [students, setStudents] = useState(studentsByParent);

  // ⭐ Function to add student
  const addStudent = (student: any) => {
    setStudents((prev) => [...prev, student]);
  };

  const handleLogout = async () => {
    await logout();
    navigation.replace("SignIn");
  };

  const renderStudentCard = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>Age: {item.age}</Text>
    </View>
  );

  const renderLessonCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("LessonDetail", { lessonId: item.id })
      }
    >
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>View sessions →</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />

      <View style={styles.container}>
        <Text style={styles.title}>Parent Dashboard</Text>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "students" && styles.activeTab]}
            onPress={() => setActiveTab("students")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "students" && styles.activeTabText,
              ]}
            >
              My Students
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === "lessons" && styles.activeTab]}
            onPress={() => setActiveTab("lessons")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "lessons" && styles.activeTabText,
              ]}
            >
              Lessons
            </Text>
          </TouchableOpacity>
        </View>

        {/* Add Student Button */}
        {activeTab === "students" && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() =>
              navigation.navigate("CreateStudent", { addStudent })
            }
          >
            <Text style={styles.addButtonText}>+ Add Student</Text>
          </TouchableOpacity>
        )}

        {/* Tab Content */}
        {activeTab === "students" ? (
          <FlatList
            data={students}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderStudentCard}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 8 }}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          />
        ) : (
          <FlatList
            data={lessons}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderLessonCard}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 8 }}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          />
        )}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20, color: "#1a1a1a" },

  tabContainer: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
  },

  activeTab: { backgroundColor: "#4b7bec" },

  tabText: { fontSize: 16, color: "#555", fontWeight: "600" },
  activeTabText: { color: "#fff" },

  addButton: {
    backgroundColor: "#20bf6b",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 2 },
  cardSubtitle: { fontSize: 13, color: "#777" },

  logoutButton: {
    marginTop: 20,
    backgroundColor: "#ff5a5f",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  logoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});