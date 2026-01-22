import { Controller, useForm } from "react-hook-form";
import ErrorMsg from "./ErrorMsg";
import Form from "./Form";
import FormRow from "./FormRow";

const ChangePasswordForm = () => {
  const { control } = useForm();

  return (
    <Form btnContent={"Change Password"} enableLink={false}>
      <Controller
        name="oldPassword"
        control={control}
        rules={{ required: "Please provide your current password!" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName={"Current Password"}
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
        name="newPassword"
        control={control}
        rules={{ required: "Please provide your new password!" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName={"New Password"}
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
        name="confirmNewPassword"
        control={control}
        rules={{ required: "Please confirm new password!" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <FormRow
              labelName={"Confirm New Password"}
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

export default ChangePasswordForm;
