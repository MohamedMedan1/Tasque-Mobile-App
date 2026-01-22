import MainTitle from "../../components/MainTitle";
import TabScreen from "../../components/TabScreen";
import DarkModeCard from "../../components/DarkModeCard";

const Settings = () => {
  return (
    <TabScreen>
      <MainTitle content={"App Settings"} />
      <DarkModeCard/>
    </TabScreen>
  );
};

export default Settings;
