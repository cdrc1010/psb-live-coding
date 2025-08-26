import { useState } from "react";
import MembersRegistrationForm from "../components/Forms/MembersRegistrationForm";
import MembersList from "../components/MembersList";
import useGetAccounts from "../hooks/useGetAccounts";
import TemporaryPassword from "../components/TemporaryPassword";
import MyProfile from "../components/Forms/MyProfile";

const HomePage = () => {
  const [editingData, setEditingData] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "");
  const isUsingTemporaryPassword = currentUser.temporaryPassword;

  return (
    <div>
      {currentUser.isAdmin ? (
        <>
          <MembersList setEditingData={setEditingData} />
          <MembersRegistrationForm editingData={editingData} />
        </>
      ) : isUsingTemporaryPassword ? (
        <TemporaryPassword />
      ) : (
        <MyProfile />
      )}
    </div>
  );
};

export default HomePage;
