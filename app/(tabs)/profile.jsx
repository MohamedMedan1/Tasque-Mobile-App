import ChangePasswordForm from "../../components/ChangePasswordForm";
import MainTitle from "../../components/MainTitle";
import TabScreen from "../../components/TabScreen";

const Profile = () => {
  return (
    <TabScreen>
      <MainTitle content={"Profile"} />
      <ChangePasswordForm />
    </TabScreen>
  );
};

export default Profile;
