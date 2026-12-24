import React from "react";
import AdminSideBar from "../AdminSideBar";
import { Link } from "react-router-dom";

export default function AdminMainCategoryPage() {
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
          </div>
        </div>
      </div>
    </>
  );
}
