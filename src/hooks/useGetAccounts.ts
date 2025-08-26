import { useEffect, useState } from "react";

const useGetAccounts = () => {
  const [accounts, setAccounts] = useState(
    JSON.parse(localStorage.getItem("accounts") || "")
  );

  // useEffect(() => {
  //   const handleStorage = (e) => {
  //     if (e.key === "accounts") {
  //       setAccounts(JSON.parse(localStorage.getItem("accounts") || ""));
  //     }
  //     window.addEventListener("storage", handleStorage);
  //     return () => {
  //       window.removeEventListener("storage", handleStorage);
  //     };
  //   };
  // }, []);

  return { accounts, setAccounts };
};

export default useGetAccounts;
