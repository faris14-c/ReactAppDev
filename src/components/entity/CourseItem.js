import { StyleSheet, Text, View } from "react-native";
import Selector from "../UI/Selector.js";

const CourseItem = ({ course, onSelect }) => {
  // Initialisations -------------------------
  // State -----------------------------------
  // Handlers --------------------------------
  const handleSelect = () => onSelect(course);

  // View ------------------------------------
  return (
    <Selector onPress={handleSelect} pressedStyle={styles.pressedItem}>
      <View style={styles.item}>
        <Text style={styles.text}>{course.CourseName}</Text>
      </View>
    </Selector>
  );
};

const styles = StyleSheet.create({
  item: {
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "lightgray",
  },
  text: {
    fontSize: 16,
  },
  pressedItem: {
    backgroundColor: "azure",
  },
});

export default CourseItem;