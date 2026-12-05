import { useState } from "react";
import { StyleSheet } from "react-native";
import Icons from "../UI/Icons.js";
import Form from "../UI/Form.js";

const defaultCourse = {
  CourseID: null,
  CourseName: null,
  CourseDescription: null,
  CourseFaculty: null,
  CourseCampus: null,
  CourseCareers: null,
  CourseURL: null,
  CourseImageURL: null,
};

const CourseForm = ({ originalCourse, onSubmit, onCancel }) => {
  // Initialisations -------------------------
  defaultCourse.CourseID = Math.floor(100000 + Math.random() * 900000);
  defaultCourse.CourseImageURL =
    "https://www.kingston.ac.uk/sites/default/files/styles/1_1_media_sm/public/bynder/20240123_0007_Prospectus_2025_PR_Computing_UG_Student.jpg";

  const faculties = [
    { value: "Kingston School of Art", label: "Kingston School of Art" },
    {
      value: "Faculty of Business and Social Sciences",
      label: "Faculty of Business and Social Sciences",
    },
    {
      value: "Faculty of Engineering, Computing and the Environment",
      label: "Faculty of Engineering, Computing and the Environment",
    },
    {
      value: "Faculty of Health, Science, Social Care and Education",
      label: "Faculty of Health, Science, Social Care and Education",
    },
  ];

  const campuses = [
    { value: "Penrhyn Road", label: "Penrhyn Road" },
    { value: "Kingston Hill", label: "Kingston Hill" },
    { value: "Knights Park", label: "Knights Park" },
    { value: "Roehampton Vale", label: "Roehampton Vale" },
  ];

  // State -----------------------------------
  const [course, setCourse] = useState(originalCourse || defaultCourse);

  // Handlers --------------------------------
  const handleChange = (field, value) => {
    setCourse((prevCourse) => ({ ...prevCourse, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(course);
  };

  // View ------------------------------------
  const submitLabel = originalCourse ? "Modify" : "Add";
  const submitIcon = originalCourse ? <Icons.Edit /> : <Icons.Add />;

  return (
    <Form
      onSubmit={handleSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      submitIcon={submitIcon}
    >
      <Form.InputText
        label="Course name"
        value={course.CourseName}
        onChange={(value) => handleChange("CourseName", value)}
      />
      <Form.InputSelect
        label="Course faculty"
        value={course.CourseFaculty}
        onChange={(value) => handleChange("CourseFaculty", value)}
        prompt="Select a faculty"
        options={faculties}
      />
      <Form.InputSelect
        label="Course campus"
        value={course.CourseCampus}
        onChange={(value) => handleChange("CourseCampus", value)}
        prompt="Select a campus"
        options={campuses}
      />
      <Form.InputText
        label="Careers"
        value={course.CourseCareers}
        onChange={(value) => handleChange("CourseCareers", value)}
      />
      <Form.InputText
        label="Description"
        value={course.CourseDescription}
        onChange={(value) => handleChange("CourseDescription", value)}
      />
      <Form.InputText
        label="Course URL"
        value={course.CourseURL}
        onChange={(value) => handleChange("CourseURL", value)}
      />
      <Form.InputText
        label="Course image URL"
        value={course.CourseImageURL}
        onChange={(value) => handleChange("CourseImageURL", value)}
      />
    </Form>
  );
};

const styles = StyleSheet.create({});

export default CourseForm;