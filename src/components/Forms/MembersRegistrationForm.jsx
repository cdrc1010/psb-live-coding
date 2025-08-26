import { useEffect, useState } from "react";
import useGetAccounts from "../../hooks/useGetAccounts";

const MembersRegistrationForm = ({ editingData }) => {
  console.log("editingData: ", editingData);
  const { accounts, setAccounts } = useGetAccounts();
  const today = new Date();
  const formattedDateToday = today.toISOString().substring(0, 10);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    birthday: "",
    contactNumber: "",
    temporaryPassword: "",
    password: "",
    dateRegistered: formattedDateToday,
    id: Math.random().toString(36).substring(2),
  });

  useEffect(() => {
    if (editingData) {
      setFormData({
        email: editingData.email,
        name: editingData.name,
        birthday: editingData.birthday,
        contactNumber: editingData.contactNumber,
        temporaryPassword: editingData.temporaryPassword,
        password: editingData.password,
        dateRegistered: editingData.dateRegistered,
        id: editingData.id,
      });
    }
  }, [editingData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingData) {
      const filterOutTheSameData = accounts.filter(
        (account) => account.id !== formData.id
      );
      const updatedData = [...filterOutTheSameData, formData];

      localStorage.setItem("accounts", JSON.stringify(updatedData));
      alert("Successfully Updated");
      return;
    }
    const addNewData = [...accounts, formData];
    localStorage.setItem("accounts", JSON.stringify(addNewData));
    setAccounts((prev) => {
      return [...prev, addNewData];
    });

    setFormData({
      email: "",
      name: "",
      birthday: "",
      contactNumber: "",
      temporaryPassword: "",
      password: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="form">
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

        <div>
          <label>
            Temporary Password:
            <input
              type="password"
              required={editingData ? false : true}
              name="temporaryPassword"
              value={formData.temporaryPassword}
              onChange={handleChange}
            />
          </label>
        </div>

        <button>
          {editingData ? "Update member details" : "Create account"}
        </button>
      </form>
    </div>
  );
};

export default MembersRegistrationForm;
