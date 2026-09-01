import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CreatePlayerScreen from "./src/views/CreatePlayerScreen";
import SpecializationScreen from "./src/views/SpecializationScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="CreatePlayer" component={CreatePlayerScreen} />
        <Stack.Screen name="Specialization" component={SpecializationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
