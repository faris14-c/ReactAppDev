import { StyleSheet } from "react-native";
import Screen from "../layout/Screen.js";
import CourseForm from "../entity/CourseForm.js";

const CourseAddScreen = ({ navigation, route }) => {
  // Initialisations -------------------------
  const { onAdd } = route.params;

  // State -----------------------------------
  // Handlers --------------------------------
  const handleCancel = () => navigation.goBack();

  // View ------------------------------------
  return (
    <Screen>
      <CourseForm onSubmit={onAdd} onCancel={handleCancel} />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default CourseAddScreen;