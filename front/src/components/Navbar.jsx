import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-900 text-white p-8 flex justify-between">
      <h1 className="font-bold text-lg">Mistic.pk Internship System</h1>
      <div className="space-x-4">
        <Link to="/admin">Admin</Link>
        <Link to="/intern">Intern</Link>
      </div>
    </div>
  );
}

export default Navbar;