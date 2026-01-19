import { Text, TouchableOpacity, View } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/Form.style";
import Link from "./Link";
import { useMemo } from "react";

function Form({ children, btnContent, linkType,onPress }) {
  const { curColors: colors } = useThemeColor();
  const formStyles = useMemo(() => getStyles(colors),[colors]); 

  return (
    <View style={formStyles.form}>
      <View style={formStyles.formContainer}>{children}</View>
      <View style={formStyles.controlBox}>
        <TouchableOpacity style={formStyles.btn} onPress={onPress}>
          <Text style={formStyles.btnText}>{btnContent}</Text>
        </TouchableOpacity>
        <Link linkType={linkType} />
      </View>
    </View>
  );
}

export default Form;
