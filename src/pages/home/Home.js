import Chart from "../../components/chart/Chart";
import Featured from "../../components/featured/Featured";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import TableList from "../../components/table/Table";
import Widget from "../../components/widget/Widget";
import "./home.scss";

const Home = ({type}) => {
  return (
    <div className='home'>
      
      <Sidebar />
      <div className="homeContainer">
      <Navbar/>
      <div className="widgets">
        <Widget type="user"/>
        <Widget type="order"/>
        <Widget type="earning"/>
        <Widget type="balance"/>
      </div>
      <div className="charts">
        <Featured/>
        {/* Note(As Important): When different pages pass different props(values) into one component/page, the component will only will only be able to receive/use it when you are on the page/component that passed it(e.i when the page is visited). 
        So this makes it easier to be able to pass same props/variable with different value from different pages/components.   */}
        <Chart title="Last 6 Months (Revenue)" aspect={3 / 1}/>
      </div>
      <div className="listContainer">
        <div className="listTitle">Latest Transactions</div>
        <TableList/>
      </div>
      </div>

    </div>
  )
}

export default Home
