import useGetAccounts from "../hooks/useGetAccounts";
import styles from "./memberslist.module.css";

const MembersList = ({ setEditingData }) => {
  const { accounts } = useGetAccounts();

  const handleEdit = (data) => {
    setEditingData(data);
  };

  return (
    <div className={styles.membersContainer}>
      {accounts.map((acc, idx) => {
        if (acc.isAdmin) return null;
        return (
          <div className={styles.member} key={idx}>
            <details>
              <summary>{acc.name} </summary>
              <p>Email: {acc.email}</p>
              <p>Contact Number: {acc.contactNumber}</p>
              <p>Birthday: {acc.birthday}</p>
            </details>
            <span
              onClick={() => {
                handleEdit(acc);
              }}
            >
              &#x270E;
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default MembersList;
