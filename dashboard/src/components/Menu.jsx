import { useState } from "react";
import React  from "react";
import { Link } from "react-router-dom";

const Menu = () => {
 
   const [selectMenu, setSelectMenu] = useState(0);
   const[isprofileDropdownOpen,setIsProfileDropdownOpen]=useState(false);

   const HandleMenuClick =(index)=>{
    setSelectMenu(index)

   }

    const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isprofileDropdownOpen);
  };

  const menuClass="menu";
  const ActiveMenuClass="menu selected";
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{ textDecoration: "none" }} to="/" onClick={()=>HandleMenuClick(0)}>
              <p className={selectMenu===0?ActiveMenuClass:menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/orders" onClick={() => HandleMenuClick(1)}>
              <p className={selectMenu===1?ActiveMenuClass:menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/holdings" onClick={() => HandleMenuClick(2)}>
              <p className={selectMenu===2?ActiveMenuClass:menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/positions" onClick={() => HandleMenuClick(3)}>
              <p className={selectMenu===3?ActiveMenuClass:menuClass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/funds" onClick={() => HandleMenuClick(4)}>
              <p className={selectMenu===4?ActiveMenuClass:menuClass} >Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/apps" onClick={() => HandleMenuClick(5)}>
              <p className={selectMenu===5?ActiveMenuClass:menuClass}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
