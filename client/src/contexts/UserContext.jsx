import { createContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

  return (
    <UserContext.Provider value={userData}>{children}</UserContext.Provider>
  );
}

export default UserContext;
