import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './src/screens/HomeScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import AlertasScreen from './src/screens/AlertasScreen';

export type RootTabParamList = {
  Home: undefined;
  Cadastro: undefined;
  Alertas: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1F497D' },
          headerTintColor: '#ffffff',
          headerTitleAlign: 'center',
          tabBarActiveTintColor: '#1F497D',
          tabBarInactiveTintColor: '#7f8c8d',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            paddingBottom: 5,
            height: 60,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Status da Base' }}
        />
        <Tab.Screen
          name="Cadastro"
          component={CadastroScreen}
          options={{ title: 'Novo Sensor' }}
        />
        <Tab.Screen
          name="Alertas"
          component={AlertasScreen}
          options={{ title: 'Alertas Críticos' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
