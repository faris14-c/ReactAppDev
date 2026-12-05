import { StyleSheet } from "react-native";
import Screen from "../layout/Screen.js";
import CourseView from "../entity/CourseView.js";

const CourseViewScreen = ({ navigation, route }) => {
  // Initialisations -------------------------
  const { course, onDelete, onModify } = route.params;

  // State -----------------------------------
  // Handlers --------------------------------
  const gotoModifyScreen = () =>
    navigation.navigate("CourseModifyScreen", { course, onModify });

  // View ------------------------------------
  return (
    <Screen>
      <CourseView
        course={course}
        onDelete={onDelete}
        onModify={gotoModifyScreen}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default CourseViewScreen;