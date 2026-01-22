import TabScreen from "../../components/TabScreen";
import GlassCard from "../../components/GlassCard";
import MainTitle from "../../components/MainTitle";
import { useQueryClient } from "@tanstack/react-query";

const Home = () => {
  const queryClieny = useQueryClient();
  const userData = queryClieny.getQueryData(['user']);
  const userFirstName = userData?.name?.split(' ')[0] ?? "User"; 

  return (
    <TabScreen>
      <MainTitle content={`Welome, ${userFirstName}`} />
      <GlassCard/>
      <GlassCard/>
      <GlassCard/>
    </TabScreen>
  );
};

export default Home;
