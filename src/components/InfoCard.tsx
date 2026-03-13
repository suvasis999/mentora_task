import { View, Text, StyleSheet } from "react-native";

export default function InfoCard({ title, subtitle }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.sub}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    backgroundColor: "#f7f9fc",
    borderRadius: 8,
    marginVertical: 6,
  },
  title: { fontSize: 16, fontWeight: "500" },
  sub: { fontSize: 14, color: "#555" },
});