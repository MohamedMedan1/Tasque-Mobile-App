import { Controller, useForm } from "react-hook-form";
import ErrorMsg from "./ErrorMsg";
import Form from "./Form";
import FormRow from "./FormRow";
import { useLogin } from "../hooks/useLogin";

const LoginForm = () => {
  const { control, handleSubmit } = useForm();
  const { mutate,isPending } = useLogin();

  const onSubmit = (data) => {
    mutate({email:data.email, password:data.password});
  }

  return (
    <Form btnContent={"Sign in"} linkType={"signUp"} isLoading={isPending} onPress = {handleSubmit(onSubmit)}>
      <Controller
        control={control}
        name="email"
        rules={{ required: "Please provide your email" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName="Email address"
              isEmail={true}
              isSecureText={false}
              autoCapitalized="none"
              applyAutoCorrect={true}
              inputIcon="person"
              onChange={onChange}
              value={value}
            />
            {error && <ErrorMsg msg={error.message} />}
          </>
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={{ required: "Please provide your password" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName="Password"
              isEmail={false}
              isSecureText={true}
              applyAutoCorrect={false}
              inputIcon="lock-closed-outline"
              onChange={onChange}
              value={value}
            />
            {error && <ErrorMsg msg={error.message} />}
          </>
        )}
      />
    </Form>
  );
};

export default LoginForm;
