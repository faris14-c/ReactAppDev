import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import Icons from "./Icons.js";
import { Button, ButtonTray } from "./Button.js";

const Form = ({ children, onSubmit, onCancel, submitLabel, submitIcon }) => {
  return (
    <KeyboardAvoidingView
      style={styles.formContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView>
        <View style={styles.formItems}>{children}</View>

        <ButtonTray>
          <Button label={submitLabel} icon={submitIcon} onClick={onSubmit} />
          <Button label="Cancel" icon={Icons.Close()} onClick={onCancel} />
        </ButtonTray>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const InputText = ({ label, value, onChange }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.itemLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        style={styles.itemTextInput}
      />
    </View>
  );
};

const InputSelect = ({
  label,
  prompt,
  options,
  value,
  onChange,
  isLoading,
}) => {
  return (
    <View style={styles.item}>
      <Text style={styles.itemLabel}>{label}</Text>
      {isLoading ? (
        <View style={styles.itemLoading}>
          <Text style={styles.itemLoadingText}>Loading records ...</Text>
        </View>
      ) : (
        <Picker
          mode="dropdown"
          selectedValue={value}
          onValueChange={onChange}
          style={styles.itemPickerStyle}
          itemStyle={styles.itemPickerItemStyle}
        >
          <Picker.Item label={prompt} value={null} />

          {options.map((option, index) => (
            <Picker.Item
              key={index}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      )}
    </View>
  );
};

Form.InputText = InputText;
Form.InputSelect = InputSelect;

// Styles ------------------------------------
const styles = StyleSheet.create({
  formContainer: {
    padding: 10,
    flex: 1,
  },
  formItems: {
    gap: 5,
  },
  item: {
    marginBottom: 12,
  },
  itemLabel: {
    color: "grey",
    fontSize: 16,
    marginBottom: 5,
  },
  itemTextInput: {
    height: 50,
    paddingLeft: 10,
    fontSize: 16,
    backgroundColor: "white",
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "lightgrey",
  },
  itemPickerStyle: {
    backgroundColor: "whitesmoke",
  },
  itemPickerItemStyle: {
    height: 110,
    fontSize: 16,
  },
  itemLoading: {
    padding: 10,
    backgroundColor: "mistyrose",
    justifyContent: "center",
    paddingLeft: 10,
  },
  itemLoadingText: {
    color: "grey",
    fontSize: 16,
  },
});

export default Form;