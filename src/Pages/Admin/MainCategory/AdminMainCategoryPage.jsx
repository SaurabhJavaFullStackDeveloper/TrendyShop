import React, { useEffect, useState } from "react";
import AdminSideBar from "../AdminSideBar";
import { Link } from "react-router-dom";

export default function AdminMainCategoryPage() {
  let [MainCategoryStateData, setMainCategoryStateData] = useState([]);
  async function deleteRecord(id) {
    if (window.confirm("Are You Sure to Delete That Record : ")) {
      let response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory/${id}`,
        {
          method: "DELETE",
          headers: {
            contentType: "application/json",
          },
        },
      );
      response = await response.json();
      setMainCategoryStateData(
        MainCategoryStateData.filter((x) => x.id !== id),
      );
    }
  }

  useEffect(() => {
    (async () => {
      let response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory`,
        {
          Method: "GET",
          headers: {
            "content-type": "application/json",
          },
        },
      );
      response = await response.json();
      setMainCategoryStateData(response);
    })();
  }, []);
  return (
    <>
      <div className="container my-3 admin">
        <div className="row">
          <div className="col-md-3">
            <AdminSideBar />
          </div>
          <div className="col-md-9">
            <h5 className="bg-primary text-center p-2 text-light">
              Main Category{" "}
              <Link to="/admin/maincategory/create">
                <i className="bi bi-plus text-light float-end"></i>
              </Link>
            </h5>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Pic</th>
                    <th>Status</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {MainCategoryStateData.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>
                          <Link
                            to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`}
                            target="_blank"
                          >
                            <img
                              src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`}
                              height={60}
                              width={80}
                              alt=""
                            />
                          </Link>
                        </td>
                        <td>{item.status ? "Active" : "Inactive"}</td>

                        <td>
                          <Link
                            to={`/admin/maincategory/update/${item.id}`}
                            className="btn btn-primary"
                          >
                            <i className="'bi bi-pencil"></i>
                          </Link>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => deleteRecord(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
