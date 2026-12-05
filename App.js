import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ModuleListScreen from "./src/components/screens/ModuleListScreen";
import ModuleAddScreen from "./src/components/screens/ModuleAddScreen";
import ModuleViewScreen from "./src/components/screens/ModuleViewScreen";
import ModuleModifyScreen from "./src/components/screens/ModuleModifyScreen";
import CourseListScreen from "./src/components/screens/CourseListScreen";
import CourseViewScreen from "./src/components/screens/CourseViewScreen";
import CourseAddScreen from "./src/components/screens/CourseAddScreen";
import CourseModifyScreen from "./src/components/screens/CourseModifyScreen";

const Stack = createNativeStackNavigator();

export const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CourseListScreen"
        screenOptions={{
          headerStyle: { backgroundColor: "black" },
          headerTintColor: "white",
        }}
      >
        <Stack.Screen
          name="CourseListScreen"
          component={CourseListScreen}
          options={{ title: "List courses" }}
        />
        <Stack.Screen
          name="ModuleAddScreen"
          component={ModuleAddScreen}
          options={{ title: "Add module" }}
        />
        <Stack.Screen
          name="ModuleViewScreen"
          component={ModuleViewScreen}
          options={{ title: "View module" }}
        />
        <Stack.Screen
          name="ModuleModifyScreen"
          component={ModuleModifyScreen}
          options={{ title: "Modify module" }}
        />
        <Stack.Screen
          name="CourseViewScreen"
          component={CourseViewScreen}
          options={{ title: "View course" }}
        />
        <Stack.Screen
        name="CourseAddScreen"
        component={CourseAddScreen}
        options={{ title: "Add course" }}
      />
        <Stack.Screen
          name="CourseModifyScreen"
          component={CourseModifyScreen}
          options={{ title: "Modify course" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;