import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useThemeColor } from "../hooks/useThemeColor";
import { getStyles } from "../styles/Form.style";
import Link from "./Link";
import { useMemo } from "react";

function Form({ children, btnContent,enableLink = true,linkType,isLoading,onPress }) {
  const { curColors: colors } = useThemeColor();
  const formStyles = useMemo(() => getStyles(colors,isLoading),[colors,isLoading]); 

  return (
    <View style={formStyles.form}>
      <View style={formStyles.formContainer}>{children}</View>
      <View style={formStyles.controlBox}>
        <TouchableOpacity style={[formStyles.btn,isLoading &&{opacity:0.7}]} onPress={onPress} disabled={isLoading}>
          {isLoading ?
            <ActivityIndicator color={colors.btnText || "#white"} size={20} />
          : <Text style={formStyles.btnText}>{btnContent}</Text>}
        </TouchableOpacity>
        {enableLink && <Link linkType={linkType} />}
      </View>
    </View>
  );
}

export default Form;
