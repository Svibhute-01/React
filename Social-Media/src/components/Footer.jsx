const Footer = () => {
  return (
    <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
      
      {/* Left side */}
      <div className="col-md-4 d-flex align-items-center">
        <span className="mb-3 mb-md-0 text-body-secondary">
          © 2025 Company, Inc
        </span>
      </div>

      {/* Right side icons */}
      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
        <li className="ms-3">
          <a
            href="https://instagram.com"
            className="text-body-secondary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-instagram fs-4"></i>
          </a>
        </li>

        <li className="ms-3">
          <a
            href="https://facebook.com"
            className="text-body-secondary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-facebook fs-4"></i>
          </a>
        </li>

        <li className="ms-3">
          <a
            href="https://github.com"
            className="text-body-secondary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-github fs-4"></i>
          </a>
        </li>
      </ul>

    </footer>
  );
};

export default Footer;
