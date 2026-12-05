import { useState } from "react";
import { LogBox, StyleSheet, View } from "react-native";
import Screen from "../layout/Screen.js";
import CourseList from "../entity/courses/CourseList.js";
import initialCourses from "../../data/courses.js";
import { Button, ButtonTray } from "../UI/Button.js";
import Icons from "../UI/Icons.js";

const CourseListScreen = ({ navigation }) => {
  // Initialisations -------------------------
  LogBox.ignoreLogs(["Non-serializable values were found in the navigation state"]);

  // State -----------------------------------
  const [courses, setCourses] = useState(initialCourses);

  // Handlers --------------------------------
  const handleAdd = (course) => setCourses([...courses, course]);

  const handleDelete = (course) => {
  setCourses(courses.filter((item) => item.CourseID !== course.CourseID));
};

const handleModify = (updatedCourse) =>
  setCourses(
    courses.map((course) =>
      course.CourseID === updatedCourse.CourseID ? updatedCourse : course
    )
  );

const onAdd = (course) => {
  handleAdd(course);
  navigation.goBack();
};

const onModify = (updatedCourse) => {
  handleModify(updatedCourse);
  navigation.goBack();
};

const onDelete = (course) => {
  handleDelete(course);
  navigation.goBack();
};

const gotoViewScreen = (course) =>
  navigation.navigate("CourseViewScreen", { course, onDelete, onModify });

const gotoAddScreen = () =>
  navigation.navigate("CourseAddScreen", { onAdd });

  // View ------------------------------------
  return (
    <Screen>
      <View style={styles.container}>
      <ButtonTray>
        <Button
          label="Add Course"
          icon={<Icons.Add />}
          onClick={gotoAddScreen}
        />
      </ButtonTray>
      <CourseList courses={courses} onSelect={gotoViewScreen} />
    </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 15, 
  },
});

export default CourseListScreen;