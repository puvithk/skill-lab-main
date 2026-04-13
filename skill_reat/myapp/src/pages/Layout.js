import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div className="bg-black text-red-100">
      <nav className="grid grid-flow-col grid-cols-2" >
        <div className="nabvbar">
        <ul className="grid grid-flow-col">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/blogs">Blogs</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul> 
        </div>
      </nav>
     

      <Outlet />
    </div>
  )
};

export default Layout;