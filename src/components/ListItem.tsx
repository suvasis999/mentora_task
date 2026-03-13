import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

interface ListItemProps {
  title: string;
  subtitle?: string;
  onPress?: () => void;
}

export default function ListItem({ title, subtitle, onPress }: ListItemProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: "#f2f4f8",
    borderRadius: 8,
    marginVertical: 6,
  },
  textContainer: {
    flexDirection: "column",
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1e1e1e",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },
});