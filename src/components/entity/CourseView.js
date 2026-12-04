import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import FullWidthImage from "react-native-fullwidth-image";
import { Button, ButtonTray } from "../UI/Button.js";
import Icons from "../UI/Icons.js";

const CourseView = ({ course, onDelete, onModify }) => {
  // Initialisations -------------------------
  // State -----------------------------------
  // Handlers --------------------------------
  const handleDelete = () => onDelete(course);

  const requestDelete = () =>
    Alert.alert(
      "Delete Warning",
      `Are you sure you want to delete this course? ${course.CourseName}`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: handleDelete, style: "destructive" },
      ]
    );

  // View ------------------------------------
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <FullWidthImage
        source={{ uri: course.CourseImageURL }}
        style={styles.image}
      />

      <View style={styles.infoTray}>
        <Text style={styles.boldText}>{course.CourseName}</Text>
        <Text style={styles.text}>
          {course.CourseFaculty}
          <Text style={styles.dimText}> (Faculty)</Text>
        </Text>
        <Text style={styles.text}>
          {course.CourseCampus}
          <Text style={styles.dimText}> (Campus)</Text>
        </Text>
        <Text style={styles.text}>
          <Text style={styles.dimText}>Careers: </Text>
          {course.CourseCareers}
        </Text>
        <Text style={styles.text}>{course.CourseDescription}</Text>
        <Text style={styles.dimText}>{course.CourseURL}</Text>
      </View>

      <ButtonTray>
        <Button icon={<Icons.Edit />} label="Modify" onClick={onModify} />
        <Button
          icon={<Icons.Delete />}
          label="Delete"
          onClick={requestDelete}
        />
      </ButtonTray>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 15,
    paddingBottom: 20,
  },
  image: {
    borderRadius: 3,
  },
  infoTray: {
    gap: 8,
  },
  text: {
    fontSize: 16,
  },
  boldText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  dimText: {
    color: "gray",
  },
});

export default CourseView;