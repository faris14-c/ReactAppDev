import { StyleSheet } from "react-native";
import Screen from "../layout/Screen.js";
import CourseForm from "../entity/CourseForm.js";

const CourseModifyScreen = ({ navigation, route }) => {
  // Initialisations -------------------------
  const { course, onModify } = route.params;

  // State -----------------------------------
  // Handlers --------------------------------
  const handleCancel = () => navigation.goBack();

  // View ------------------------------------
  return (
    <Screen>
      <CourseForm
        originalCourse={course}
        onSubmit={onModify}
        onCancel={handleCancel}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default CourseModifyScreen;