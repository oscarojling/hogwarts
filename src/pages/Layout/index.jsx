import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import styles from "./layout.module.css";

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <div className={styles.main}></div>
    </>
  );
};

export default Layout;
