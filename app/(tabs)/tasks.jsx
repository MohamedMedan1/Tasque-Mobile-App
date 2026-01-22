import { View } from "react-native";
import MainTitle from "../../components/MainTitle";
import TabScreen from "../../components/TabScreen";
import TasksList from "../../components/TasksList";
import Button from "../../components/Button";

const Tasks = () => {
  return (
    <TabScreen>
      <MainTitle content={"Your Tasks"} />
      <View style={{gap:30,marginTop:"20%",}}>
        <TasksList />
        <Button content={"Add New Task"} customWidth={150} customStyle={{ marginLeft: "auto" }} />
      </View>
    </TabScreen>
  );
};


export default Tasks;
