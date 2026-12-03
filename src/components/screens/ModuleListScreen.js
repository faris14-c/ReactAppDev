import { useState } from "react";
import { LogBox, StyleSheet, View } from "react-native";
import Screen from "../layout/Screen.js";
import ModuleList from "../entity/modules/ModuleList.js";
import { Button, ButtonTray } from "../UI/Button.js";
import Icons from "../UI/Icons.js";
import initialModules from "../../data/modules.js";

const ModuleListScreen = ({ navigation }) => {
  // Initialisations -------------------------
  LogBox.ignoreLogs(["Non-serializable values were found in the navigation state"]);

  // State -----------------------------------
  const [modules, setModules] = useState(initialModules);
  const onAdd = (module) => {
  handleAdd(module);
  navigation.goBack();
};

  // Handlers --------------------------------
  const handleDelete = (module) => {
    setModules(modules.filter((item) => item.ModuleID !== module.ModuleID));
  };

  const handleModify = (updatedModule) =>
  setModules(
    modules.map((module) =>
      module.ModuleID === updatedModule.ModuleID ? updatedModule : module
    )
  );

  const onDelete = (module) => {
    handleDelete(module);
    navigation.goBack();
  };

  const onModify = (module) => {
  handleModify(module);
  navigation.navigate("ModuleViewScreen", { module, onDelete, onModify });
};

  const gotoViewScreen = (module) =>
    navigation.navigate("ModuleViewScreen", { module, onDelete, onModify});

  const gotoAddScreen = () =>
  navigation.navigate("ModuleAddScreen", { onAdd });

  // View ------------------------------------
  return (
    <Screen>
      <View style={styles.container}>
      <ButtonTray>
        <Button
          label="Add Module"
          icon={<Icons.Add />}
          onClick={gotoAddScreen}
        />
      </ButtonTray>
      <ModuleList modules={modules} onSelect={gotoViewScreen} />
    </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    gap:15,
  },
});

export default ModuleListScreen;