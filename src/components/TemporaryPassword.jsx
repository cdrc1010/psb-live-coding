import { useState } from "react";
import useGetAccounts from "../hooks/useGetAccounts";

const TemporaryPassword = () => {
  const [password, setPassword] = useState("");

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "");
  const { accounts } = useGetAccounts();

  const handleUpdatePassword = () => {
    const id = currentUser.id;
    const filterOutTheCurrentAccount = accounts.filter((acc) => acc.id !== id);
    const dataWithUpdatedPassword = {
      ...currentUser,
      temporaryPassword: "",
      password,
    };
    const updatedAccounts = [
      ...filterOutTheCurrentAccount,
      dataWithUpdatedPassword,
    ];
    localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
    localStorage.setItem(
      "currentUser",
      JSON.stringify(dataWithUpdatedPassword)
    );
    alert("Successfully updated!");
  };

  return (
    <div>
      <div>
        <label>
          Password:
          <input
            type="password"
            required
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>
      <button onClick={handleUpdatePassword}>Update Password</button>
    </div>
  );
};

export default TemporaryPassword;
