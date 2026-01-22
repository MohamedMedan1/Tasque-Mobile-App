import { StyleSheet, View } from "react-native";
import GlassCard from "./GlassCard";

const TasksList = () => {
  return (
    <View style={tasksListStyles.list}>
      <GlassCard paddingY={15} content={"Go to Gym"} />
      <GlassCard paddingY={15} content={"Learn backend"} />
      <GlassCard paddingY={15} content={"Meeting at 10:00 pm"} />
      <GlassCard paddingY={15} content={"Meeting at 10:00 pm"} />
      <GlassCard paddingY={15} content={"Meeting at 10:00 pm"} />
    </View>
  );
};

const tasksListStyles = StyleSheet.create({
  list: {
    gap: 20,
  },
});

export default TasksList;
