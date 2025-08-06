import "./datatable.scss";
import { DataGrid } from '@mui/x-data-grid';
import { userColumns, userRows } from "../../datatablesource";
import { Link } from "react-router-dom";
import { useState } from "react";



const Datatable = () => {
  const [data, setData] = useState(userRows);

  const handleDelete = (id) => {
    const newData = data.filter( item => item.id !== id  );
    setData(newData);
  };

  const actionColumn = [
    //Here the "field" ("action") are declared before use.
    // The data that will be diplayed under "field" (id) is generated from "userRows" in the "datatablesource".
    // Note: if the headerName property is not declared, the field value (e.g "action" etc.) will be used as the header name.

    { 
      field: "action", 
      headerName: "Actions",
      width: 200,
      renderCell: (params) => { // we are not using any parameter(e.g params) because we are not using any of the previous data this time
        return(
          <div className="cellAction">
            <Link to='/users/test' style={{textDecoration: 'none'}}>
              <div className="viewButton">View</div>
            </Link>
            <div className="deleteButton"  onClick={ ()=> handleDelete(params.row.id) } >Delete</div>
          </div>
        )
      }}];
      
      return (
        <div className='datatable'>
          <div className="datatableTitle">
            Add New User
            <Link to='/users/new'>
              Add New
            </Link>
          </div>
          <DataGrid className="datagrid"
            rows={data}
            columns={userColumns.concat(actionColumn)} // we use the JavaScript array method ".concat()" to add the "actionColumn"
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 9 },
              },
            }}
            pageSizeOptions={[5, 10]}
            checkboxSelection
          />
      </div>
  )
}

export default Datatable
