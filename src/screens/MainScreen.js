import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  calculatePay,
  parseNonNegativeNumber,
  formatMoney,
} from '../utils/payCalculator';

export default function MainScreen({ navigation }) {
  // State for the three inputs (kept as text exactly as typed)
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // State for validation errors and the calculated result
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    Keyboard.dismiss();

    const hoursValue = parseNonNegativeNumber(hours);
    const rateValue = parseNonNegativeNumber(hourlyRate);
    const taxValue = parseNonNegativeNumber(taxRate);

    // Validate every field before calculating
    const newErrors = {};
    if (hoursValue === null) {
      newErrors.hours = 'Enter a valid number of hours (0 or more).';
    } else if (hoursValue > 168) {
      newErrors.hours = 'Hours cannot exceed 168 (hours in a week).';
    }
    if (rateValue === null) {
      newErrors.hourlyRate = 'Enter a valid hourly rate (0 or more).';
    }
    if (taxValue === null) {
      newErrors.taxRate = 'Enter a valid tax rate (0 to 100).';
    } else if (taxValue > 100) {
      newErrors.taxRate = 'Tax rate cannot be more than 100%.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setResult(null);
      return;
    }

    // Tax rate is entered as a percentage, so convert it to a decimal
    setResult(calculatePay(hoursValue, rateValue, taxValue / 100));
  };

  const handleClear = () => {
    setHours('');
    setHourlyRate('');
    setTaxRate('');
    setErrors({});
    setResult(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Pay Calculator</Text>
        <Text style={styles.subtitle}>
          Overtime is paid at 1.5x for hours over 40.
        </Text>

        <View style={styles.card}>
          <LabeledInput
            label="Hours worked"
            value={hours}
            onChangeText={setHours}
            placeholder="e.g. 45"
            error={errors.hours}
          />
          <LabeledInput
            label="Hourly rate ($)"
            value={hourlyRate}
            onChangeText={setHourlyRate}
            placeholder="e.g. 20"
            error={errors.hourlyRate}
          />
          <LabeledInput
            label="Tax rate (%)"
            value={taxRate}
            onChangeText={setTaxRate}
            placeholder="e.g. 13"
            error={errors.taxRate}
          />

          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
              onPress={handleCalculate}
            >
              <Text style={styles.primaryButtonText}>Calculate</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
              onPress={handleClear}
            >
              <Text style={styles.secondaryButtonText}>Clear</Text>
            </Pressable>
          </View>
        </View>

        {result && (
          <View style={styles.card}>
            <Text style={styles.resultsTitle}>Results</Text>
            <ResultRow label="Pay" value={formatMoney(result.pay)} />
            <ResultRow
              label="Overtime pay"
              value={formatMoney(result.overtimePay)}
            />
            <ResultRow
              label="Total pay"
              value={formatMoney(result.totalPay)}
              highlight
            />
            <ResultRow label="Tax" value={formatMoney(result.tax)} />
          </View>
        )}

        <Pressable
          style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
          onPress={() => navigation.navigate('About')}
        >
          <Text style={styles.linkText}>About this app</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Small reusable input component: label + TextInput + error message
function LabeledInput({ label, value, onChangeText, placeholder, error }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9aa3af"
        keyboardType="decimal-pad"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

// Small reusable output row: label on the left, value on the right
function ResultRow({ label, value, highlight }) {
  return (
    <View style={[styles.resultRow, highlight && styles.resultRowHighlight]}>
      <Text style={[styles.resultLabel, highlight && styles.bold]}>{label}</Text>
      <Text style={[styles.resultValue, highlight && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 4, marginBottom: 16 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  field: { marginBottom: 14 },
  label: { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  inputError: { borderColor: '#dc2626' },
  errorText: { color: '#dc2626', fontSize: 13, marginTop: 4 },
  buttonRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: { backgroundColor: '#1d4ed8' },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  secondaryButton: { borderWidth: 1, borderColor: '#1d4ed8' },
  secondaryButtonText: { color: '#1d4ed8', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.7 },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  resultRowHighlight: { backgroundColor: '#eff6ff', paddingHorizontal: 8 },
  resultLabel: { fontSize: 16, color: '#374151' },
  resultValue: { fontSize: 16, color: '#111827' },
  bold: { fontWeight: '700' },
  linkButton: { alignSelf: 'center', padding: 8 },
  linkText: { color: '#1d4ed8', fontSize: 15, textDecorationLine: 'underline' },
});
