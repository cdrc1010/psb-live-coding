import { useState } from "react";
import useGetAccounts from "../../hooks/useGetAccounts";

const MyProfile = () => {
  const { accounts } = useGetAccounts();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "");
  const [formData, setFormData] = useState({
    email: currentUser.email,
    name: currentUser.name,
    birthday: currentUser.birthday,
    contactNumber: currentUser.contactNumber,
    password: currentUser.password,
    dateRegistered: currentUser.dateRegistered,
    id: currentUser.id,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const filterOutTheCurrentAccount = accounts.filter(
      (acc) => acc.id !== formData.id
    );
    const updatedData = [...filterOutTheCurrentAccount, formData];
    localStorage.setItem("accounts", JSON.stringify(updatedData));
    localStorage.setItem("currentUser", JSON.stringify(formData));
    alert("Successfully Updated!");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h1>Member Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input
              type="text"
              required
              name="name"
              onChange={handleChange}
              value={formData.name}
            />
          </label>
        </div>

        <div>
          <label>
            Birthday:
            <input
              type="date"
              required
              name="birthday"
              value={formData.birthday}
              onChange={handleChange}
            />
          </label>
        </div>

        <div>
          <label>
            Email:
            <input
              type="email"
              required
              name="email"
              onChange={handleChange}
              value={formData.email}
            />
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
              value={formData.password}
            />
          </label>
        </div>

        <div>
          <label>
            Contact Number:
            <input
              type="number"
              required
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
            />
          </label>
        </div>

        <button>Update Profile</button>
      </form>
    </div>
  );
};

export default MyProfile;
