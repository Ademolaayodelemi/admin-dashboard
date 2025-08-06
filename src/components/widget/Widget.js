import "./widget.scss";
import { 
  AccountBalanceWallet, 
  Person, KeyboardArrowUp, 
  ShoppingCart, 
  MonetizationOn,  
} from '@mui/icons-material';

const Widget = ({ type }) => {

  let data;

  // temporary data
  const amount = 100;
  const diff = 20;

  switch (type) {

    case "user":
      data = {
        title: "USERS",
        isMoney: false,
        link: "see all users",
        icon: <Person className="icon" 
          style={{
            color: 'crimson',
            backgroundColor: "rgba(255, 0, 0, 0.2)"
          }}
        />
      };
      break;
    case "order":
      data = {
        title: "ORDERS",
        isMoney: false,
        link: "see all users",
        icon: <ShoppingCart className="icon" 
        style={{
          backgroundColor: "rgba(218, 165, 32, 0.2)",
          color: "goldenrod",
        }}
        />
      };
      break;
    case "earning":
      data = {
        title: "EARNINGS",
        isMoney: true,
        link: "view net earnings",
        icon: <MonetizationOn className="icon" 
        style={{backgroundColor: "rgba(0, 128, 0, 0.2)", color: "green"}}
        />
      };
      break;
    case "balance":
      data = {
        title: "BALANCE",
        isMoney: true,
        link: "see details",
        icon: < AccountBalanceWallet className="icon"
        style={{
          backgroundColor: "rgba(128, 0, 128, 0.2)",
          color: "purple",
        }} 
        />
      };
      break;
      default:
      break;
  }

  return (
    <div className='widget'>

      <div className="left">
        <span className="title">{ data.title }</span>
        <span className="counter">{data.isMoney && "$"}{amount}</span>
        <span className="link">{data.link}</span>
      </div>

      <div className="right">
        <div className="percentage positive">
          <KeyboardArrowUp/>
          {diff}%
        </div>
        {data.icon}
      </div>
      
    </div>
  )
};

export default Widget
