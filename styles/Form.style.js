import { StyleSheet } from "react-native";

const getStyles = (colors,isLoading) => {
  const btnBg = isLoading ? "gray" : colors.mainPurple;
  const formStyles = StyleSheet.create({
    form: {
      gap: 30,
    },
    formContainer: {
      gap: 20,
    },
    btn: {
      backgroundColor: btnBg,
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
