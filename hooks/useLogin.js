import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { login } from "../services/apiAuth";

function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }) => login(email, password),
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

export { useLogin };
