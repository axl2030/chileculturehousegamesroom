import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="https://chileculturehousemainroom.netlify.app" className="brand">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Chile.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Chilean Culture House" />
        Main Room
      </Link>
      <nav>
        <Link to="https://chileculturehousefutbolroom.netlify.app">Next Room</Link>
      </nav>
    </header>
  );
}
