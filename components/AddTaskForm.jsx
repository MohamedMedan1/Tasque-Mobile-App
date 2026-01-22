import { Modal } from "react-native";
import Form from "./Form";
import FormRow from "./FormRow";
import ScreenWrapper from "./ScreenWrapper";

const AddTaskForm = () => {
  return (
    <Modal transparent={true}>
      <ScreenWrapper>
        <Form btnContent={"Add Task"}>
          <FormRow labelName={"name"} />
          <FormRow labelName={"description"} />
          <FormRow labelName={"priority"} />
        </Form>
      </ScreenWrapper>
    </Modal>
  );
};

export default AddTaskForm;
