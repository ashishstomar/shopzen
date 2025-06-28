import React from "react";
import { MdError } from "react-icons/md";

const NotFound404 = () => {
  return (
    <div className="container not-found-page">
      <MdError />
      <h1>OOPS! Page Doesn't Exist!</h1>
    </div>
  );
};

export default NotFound404;
