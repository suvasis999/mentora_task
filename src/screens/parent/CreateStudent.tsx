import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TextField from "../../components/TextField";
import ActionButton from "../../components/ActionButton";

export default function CreateStudent({ navigation, route }: any) {
  const { addStudent } = route.params;

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");

  const handleCreate = () => {
    if (!name || !surname || !email || !password || !dob) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: `${name} ${surname}`,
      email,
      password,
      dob,
      age: 10,
    };

    addStudent(newStudent);

    Alert.alert("Success", "Student created successfully");

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f8fc" />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Student</Text>

        <TextField placeholder="Name" value={name} onChangeText={setName} />
        <TextField placeholder="Surname" value={surname} onChangeText={setSurname} />
        <TextField placeholder="Email" value={email} onChangeText={setEmail} />
        <TextField
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <TextField placeholder="Date of Birth" value={dob} onChangeText={setDob} />

        <ActionButton label="Create Student" onPress={handleCreate} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f7f8fc" },
  container: { padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
});