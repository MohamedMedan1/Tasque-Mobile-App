import { StyleSheet } from "react-native";

const getStyles = (colors) => {
  const formStyles = StyleSheet.create({
    form: {
      gap: 30,
    },
    formContainer: {
      gap: 20,
    },
    btn: {
      backgroundColor: colors.mainPurple,
      padding: 12,
      borderRadius: 6,
    },
    btnText: {
      textAlign: "center",
      color: colors?.majorText,
      fontWeight: "600",
    },
    controlBox: {
      gap: 10,
    },
  });

  return formStyles;
};

export { getStyles };
