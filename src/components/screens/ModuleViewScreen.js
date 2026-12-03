import { StyleSheet } from "react-native";
import Screen from "../layout/Screen.js";
import ModuleView from "../entity/modules/ModuleView.js";

const ModuleViewScreen = ({ navigation, route }) => {
  // Initialisations -------------------------
  const { module, onDelete, onModify } = route.params;

  // State -----------------------------------
  // Handlers --------------------------------
  const gotoModifyScreen = () => console.log("Modify screen coming next");

  // View ------------------------------------
  return (
    <Screen>
      <ModuleView
        module={module}
        onDelete={onDelete}
        onModify={gotoModifyScreen}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default ModuleViewScreen;