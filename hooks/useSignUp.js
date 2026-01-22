import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { signUp } from "../services/apiAuth";

function useSignUp() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ name,email, password,passwordConfirm }) => signUp(name,email, password,passwordConfirm ),
    onSuccess: async (data) => {
      await AsyncStorage.setItem("auth", JSON.stringify(data));
      queryClient.setQueryData(["user"], data.user);
      
      router.replace("/(tabs)/settings");
    },
    onError: (err) => {
      console.error("Login failed:", err.message);
    },
  });

  return { mutate, isPending };
}

export { useSignUp };
