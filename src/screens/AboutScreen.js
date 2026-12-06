import { View, Text, Pressable, StyleSheet } from 'react-native';
import { STUDENT } from '../config/student';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>About</Text>

        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>{STUDENT.fullName}</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>{STUDENT.studentId}</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>{STUDENT.course}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f3f4f6' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },
  heading: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 12 },
  label: { fontSize: 13, color: '#6b7280', marginTop: 12, textTransform: 'uppercase' },
  value: { fontSize: 18, color: '#111827', fontWeight: '600', marginTop: 2 },
  button: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.7 },
});
