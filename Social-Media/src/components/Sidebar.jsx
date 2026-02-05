const Sidebar = ({ selectedtab, setselectedtab }) => {
  const handelOnClick = (tabname) => {
    setselectedtab(tabname);
  };

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
      style={{ width: "280px", height: "100vh" }}
    >
      <a
        href="#"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
      >
        <i className="bi bi-bootstrap me-2 fs-4"></i>
        <span className="fs-4">Sidebar</span>
      </a>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        <li
          className="nav-item"
          onClick={() => handelOnClick("Home")}
        >
          <a
            href="#"
            className={`nav-link ${selectedtab === "Home" ? "active" : ""}`}
          >
            <i className="bi bi-house-door me-2"></i>
            Home
          </a>
        </li>

        <li onClick={() => handelOnClick("Create Post")}>
          <a
            href="#"
            className={`nav-link ${selectedtab === "Create Post" ? "active" : ""}`}
          >
            <i className="bi bi-speedometer2 me-2"></i>
            Create Post
          </a>
        </li>
      </ul>

      <hr />
    </div>
  );
};

export default Sidebar;
