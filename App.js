import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';
import CustomDrawer from './src/components/CustomDrawer';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        {/* Navigation drawer with two items: Main and About.
            Open it with the menu icon in the header or by swiping from the left edge. */}
        <Drawer.Navigator
          initialRouteName="Main"
          drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
            headerStyle: { backgroundColor: '#1d4ed8' },
            headerTintColor: '#ffffff',
            drawerActiveTintColor: '#1d4ed8',
            drawerType: 'slide',
            drawerStyle: { width: 260, backgroundColor: '#ffffff' },
          }}
        >
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Pay Calculator', drawerLabel: 'Main' }}
          />
          <Drawer.Screen
            name="About"
            component={AboutScreen}
            options={{ title: 'About', drawerLabel: 'About' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </GestureHandlerRootView>
  );
}
