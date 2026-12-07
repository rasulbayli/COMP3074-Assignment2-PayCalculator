import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Custom content for the navigation drawer.
// It lists every screen registered in the Drawer.Navigator and
// highlights the one that is currently active.
export default function CustomDrawer({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <Text style={styles.header}>Pay Calculator</Text>

      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const { options } = descriptors[route.key];
        const label = options.drawerLabel ?? options.title ?? route.name;

        return (
          <Pressable
            key={route.key}
            style={[styles.item, focused && styles.itemActive]}
            onPress={() => navigation.navigate(route.name)}
          >
            <Text style={[styles.itemText, focused && styles.itemTextActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', paddingHorizontal: 12 },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1d4ed8',
    marginBottom: 16,
    marginLeft: 8,
  },
  item: { paddingVertical: 14, paddingHorizontal: 12, borderRadius: 8, marginBottom: 4 },
  itemActive: { backgroundColor: '#dbeafe' },
  itemText: { fontSize: 16, color: '#374151' },
  itemTextActive: { color: '#1d4ed8', fontWeight: '700' },
});
