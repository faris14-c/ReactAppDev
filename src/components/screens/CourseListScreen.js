import { useState } from "react";
import { LogBox, StyleSheet } from "react-native";
import Screen from "../layout/Screen.js";
import CourseList from "../entity/courses/CourseList.js";
import initialCourses from "../../data/courses.js";

const CourseListScreen = ({ navigation }) => {
  // Initialisations -------------------------
  LogBox.ignoreLogs(["Non-serializable values were found in the navigation state"]);

  // State -----------------------------------
  const [courses, setCourses] = useState(initialCourses);

  // Handlers --------------------------------
  const handleDelete = (course) => {
  setCourses(courses.filter((item) => item.CourseID !== course.CourseID));
};

const onDelete = (course) => {
  handleDelete(course);
  navigation.goBack();
};

const gotoViewScreen = (course) =>
  navigation.navigate("CourseViewScreen", { course, onDelete });

  // View ------------------------------------
  return (
    <Screen>
      <CourseList courses={courses} onSelect={gotoViewScreen} />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default CourseListScreen;