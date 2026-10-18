import Sidebar from "../Sidebar/Sidebar";
import DotField from "../DotField/DotField";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="app-layout">
      <DotField />
      <Sidebar />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;