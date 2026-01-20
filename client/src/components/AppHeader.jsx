import { useContext } from "react";
import { UserContext } from "../contexts/UserContext.js";

function AppHeader() {
  const { username } = useContext(UserContext);

  return (
    <header className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {username}</h2>
    </header>
  );
}

export default AppHeader;
