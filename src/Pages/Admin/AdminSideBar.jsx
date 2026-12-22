import React from "react";
import { Link } from "react-router-dom";

export default function AdminSideBar() {
  return (
    <>
      <div className="list-group">
        <Link
          to="/admin"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-house-check">
            <span className="float-end">Home</span>
          </i>
        </Link>
        <Link
          to="/admin/maincategory"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-bookmark-plus">
            <span className="float-end">Main Category</span>
          </i>
        </Link>
        <Link
          to="/admin/subcategory"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-bookmark-plus">
            <span className="float-end">Sub Category</span>
          </i>
        </Link>

        <Link
          to="/admin/brand"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-shield-check">
            <span className="float-end">Brand</span>
          </i>
        </Link>
        <Link
          to="/admin/product"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-tags-fill">
            <span className="float-end">Product</span>
          </i>
        </Link>
        <Link
          to="/admin/feature"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-list-ol">
            <span className="float-end">Feature</span>
          </i>
        </Link>
        <Link
          to="/admin/faq"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-question-circle">
            <span className="float-end">Faq</span>
          </i>
        </Link>
        <Link
          to="/admin/setting"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-gear">
            <span className="float-end">Setting</span>
          </i>
        </Link>
        <Link
          to="/admin/newsletter"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-envelope">
            <span className="float-end">Newsletter</span>
          </i>
        </Link>
        <Link
          to="/admin/checkout"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-bag-check">
            <span className="float-end">Checkout</span>
          </i>
        </Link>
        <Link
          to="/admin/contactus"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-telephone">
            <span className="float-end">Contact Us</span>
          </i>
        </Link>
        <Link
          to="/admin/user"
          className="list-group-item list-group-item-action active mb-1"
          aria-current="true"
        >
          <i className="fs-5 bi bi-people">
            <span className="float-end">User</span>
          </i>
        </Link>
      </div>
    </>
  );
}
