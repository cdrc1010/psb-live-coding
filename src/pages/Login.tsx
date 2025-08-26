import { useEffect, useState } from "react";
import useAuthContext from "../hooks/useAuthContext";
import useGetAccounts from "../hooks/useGetAccounts";
import { useNavigate } from "react-router";

const Login = () => {
  const { accounts } = useGetAccounts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("formData: ", formData);
    const findAccountUsingEmail = accounts.find(
      (account) => account.email === formData.email
    );
    const isPasswordMatch =
      findAccountUsingEmail.password === formData.password ||
      findAccountUsingEmail.temporaryPassword === formData.password;

    if (!isPasswordMatch) {
      alert("Email or password does not match");
      return;
    }
    alert("Successfully Logged In!");
    localStorage.setItem("currentUser", JSON.stringify(findAccountUsingEmail));
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email:
            <input type="email" required name="email" onChange={handleChange} />
          </label>
        </div>

        <div>
          <label>
            Password:
            <input
              type="password"
              required
              name="password"
              onChange={handleChange}
            />
          </label>
        </div>
        <button>Login</button>
      </form>
    </div>
  );
};

export default Login;
