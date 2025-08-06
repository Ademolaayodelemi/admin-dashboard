import "./navbar.scss";
import { 
  Search, 
  Language, 
  DarkMode, 
  FullscreenExit, 
  NotificationsNone, 
  ChatBubble,
  List
 } from '@mui/icons-material';
 import { useContext } from 'react';
import { DarkModeContext } from "../../context/darkModeContext";

const Navbar = () => {
// here, we use destructuring{} to extract dispatch ({dispatch}) from the values({darkMode:xxx, dispatch} ) passed into the "DarkModeContext"
  const {dispatch} = useContext(DarkModeContext);
  return (
    <div className='navbar'>
      <div className="wrapper">
        <div className="search">
          <input type="text" placeholder="search..." />
          <Search/>
        </div>
        <div className="items">
          <div className="item">
            <Language className="icon" />
            English
          </div>
          <div className="item">
            <DarkMode
              className="icon"
              onClick={() => dispatch({ type: "TOGGLE" })}
            />
          </div>
          <div className="item">
            <FullscreenExit className="icon" />
          </div>
          <div className="item">
            <NotificationsNone className="icon" />
            <div className="counter">1</div>
          </div>
          <div className="item">
            <ChatBubble className="icon" />
            <div className="counter">2</div>
          </div>
          <div className="item">
            <List className="icon" />
          </div>
          <div className="item">
            <img
              src="https://images.pexels.com/photos/941693/pexels-photo-941693.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
              alt=""
              className="avatar"
            />
          </div>
        </div>
      </div>
    </div>
  )
};

export default Navbar
