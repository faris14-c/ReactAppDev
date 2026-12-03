import { StyleSheet, Text, View } from "react-native";
import Selector from "./Selector";

export const Button = ({ label, icon, onClick, styleLabel, styleButton }) => {
  // Initialisations -------------------------
  // State -----------------------------------
  // Handlers --------------------------------
  // View ------------------------------------
  return (
    <Selector
      onPress={onClick}
      style={[styles.button, styleButton]}
      pressedStyle={styles.pressedButton}
    >
      {icon ? icon : null}
      <Text style={[styles.text, styleLabel]}>{label}</Text>
    </Selector>
  );
};

export const ButtonTray = ({ children }) => {
  // Initialisations -------------------------
  // State -----------------------------------
  // Handlers --------------------------------
  // View ------------------------------------
  return <View style={styles.buttonTray}>{children}</View>;
};

const styles = StyleSheet.create({
  buttonTray: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 10,
  },
  button: {
    minWidth: 100,
    minHeight: 50,
    borderWidth: 1,
    borderColor: "grey",
    padding: 3,
    flex: 1,
    flexDirection: "row",
    gap: 5,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
  },
  text: {
    fontSize: 16,
  },
  pressedButton: {
    backgroundColor: "azure",
    elevation: 5,
  },
});