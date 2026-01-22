import { Controller, useForm } from "react-hook-form";
import ErrorMsg from "./ErrorMsg";
import Form from "./Form";
import FormRow from "./FormRow";
import { useSignUp } from "../hooks/useSignUp";

function SignUpForm() {
  const { control, handleSubmit, watch } = useForm();
  const {mutate,isPending} = useSignUp();
  const passwordValue = watch("password");

  const onSubmit = (data) => {
    const newAccInfo = { ...data };
    mutate(newAccInfo);
  };
  return (
    <Form
      isLoading={isPending}
      btnContent={"Sign up"}
      linkType={"login"}
      onPress={handleSubmit(onSubmit)}
    >
      <Controller
        name="name"
        control={control}
        rules={{ required: "Please provide you name!" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName="Username"
              isEmail={false}
              isSecureText={false}
              autoCapitalized="none"
              applyAutoCorrect={true}
              inputIcon="person-circle-outline"
              onChange={onChange}
              value={value}
            />
            {error && <ErrorMsg msg={error.message} />}
          </>
        )}
      />
      <Controller
        name="email"
        control={control}
        rules={{ required: "Please provide you email!" }}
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
        name="password"
        control={control}
        rules={{
          required: "Please provide you password!",
          minLength: {
            value: 8,
            message: "Password must be at least 8 characters",
          },
          maxLength: {
            value:16,
            message: "Password must be at most 16 characters",
          },
        }}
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

      <Controller
        name="passwordConfirm"
        control={control}
        rules={{
          required: "Please confirm your password!",
          validate: (value) =>
            value === passwordValue || "Passwords do not match",
        }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName="Confirm Password"
              isEmail={false}
              isSecureText={true}
              applyAutoCorrect={false}
              inputIcon="checkmark-outline"
              onChange={onChange}
              value={value}
            />
            {error && <ErrorMsg msg={error.message} />}
          </>
        )}
      />
    </Form>
  );
}

export default SignUpForm;
