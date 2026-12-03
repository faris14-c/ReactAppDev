import { ScrollView, StyleSheet } from "react-native";
import CourseItem from "./CourseItem.js";

const CourseList = ({ courses, onSelect }) => {
  // Initialisations -------------------------
  // State -----------------------------------
  // Handlers --------------------------------
  // View ------------------------------------
  return (
    <ScrollView style={styles.container}>
      {courses.map((course) => {
        return (
          <CourseItem
            key={course.CourseID}
            course={course}
            onSelect={onSelect}
          />
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({});

export default CourseList;