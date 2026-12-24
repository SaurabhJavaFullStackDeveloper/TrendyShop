import React, { useState } from "react";

import { Link } from "react-router-dom";
import TextValidators from "../../../FormValidator/TextValidators";
import AdminSideBar from "../AdminSideBar";

export default function AdminCreateMainCategoryPage() {
  let [data, setData] = useState({
    name: "",
    pic: "",
    status: true,
  });
  let [errorMessage, setErrorMessage] = useState({
    name: "Name Field is Mandatory",
    pic: "Pic Field is Mandatory",
  });
  let [show, setShow] = useState(false);
  function getInputData(e) {
    let name = e.target.name;
    let value = name === "pic" ? e.target.files[0].name : e.target.value;

    setData({
      ...data,
      [name]: name === "status" ? (value === "1" ? true : false) : value,
    });
    setErrorMessage({ ...errorMessage, [name]: TextValidators(e) });
  }
  function postData(e) {
    e.preventDefault();
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) {
      setShow(true);
    } else {
      alert(`
            Name : ${data.name}
            Pic  : ${data.pic}
            Status : ${data.status}
            `);
    }
  }
  return (
    <>
      <div className="container my-3 admin">
        <div className="row">
          <div className="col-md-3">
            <AdminSideBar />
          </div>
          <div className="col-md-9">
            <h5 className="bg-primary text-center p-2 text-light">
              Create Main Category{" "}
              <Link to="/admin/maincategory">
                <i className="bi bi-arrow-left text-light float-end"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className="col-12 mb-3">
                  <label>
                    Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    onChange={getInputData}
                    placeholder="Product Name"
                    className={`form-control  ${show && errorMessage.name ? "border-danger" : "border-primary"} `}
                  />
                  {show && errorMessage.name ? (
                    <p className="text-danger">{errorMessage.name}</p>
                  ) : null}
                </div>
                <div className="col-md-6 mb-3">
                  <label>
                    Pic <span className="text-danger">*</span>
                  </label>
                  <input
                    type="file"
                    name="pic"
                    onChange={getInputData}
                    className={`form-control  ${show && errorMessage.pic ? "border-danger" : "border-primary"} `}
                  />
                  {show && errorMessage.name ? (
                    <p className="text-danger">{errorMessage.pic}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>
                    Status <span className="text-danger">*</span>
                  </label>
                  <select
                    name="status"
                    onChange={getInputData}
                    className="form-select border-primary"
                  >
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </select>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100">
                    Create
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
