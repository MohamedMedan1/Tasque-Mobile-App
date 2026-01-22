import DarkModeToggler from "./DarkModeToggler";
import GlassCard from "./GlassCard";

const DarkModeCard = () => {
  return (
    <GlassCard content={"Dark Mode"}>
      <DarkModeToggler />
    </GlassCard>
  );
};
export default DarkModeCard;
