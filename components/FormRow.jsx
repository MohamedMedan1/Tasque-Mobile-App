import { Ionicons } from "@expo/vector-icons";
import {Text, TextInput, View } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/FormRow.style";
import { useMemo } from "react";

const FormRow = ({
  labelName,
  autoCapitalized,
  isSecureText,
  applyAutoCorrect,
  isEmail,
  inputIcon,
  onChange,
  value,
}) => {
  const { curColors:colors } = useThemeColor();
  const formRowStyles = useMemo(() => getStyles(colors), [colors]);
  
  return (
    <View style={formRowStyles.rowBox}>
      <Text style={formRowStyles.label}>{labelName}</Text>
      <View style={formRowStyles.inputBox}>
        {inputIcon && <Ionicons name={inputIcon} style={formRowStyles.icon} />}
        <TextInput
          style={[formRowStyles.input, { padding: inputIcon ? 45 : 15 }]}
          secureTextEntry={isSecureText}
          keyboardType={isEmail ? "email-address" : "default"}
          autoCapitalize={autoCapitalized}
          autoCorrect={applyAutoCorrect}
          onChangeText={onChange}
          value={value}
        />
      </View>
    </View>
  );
};
export default FormRow;
