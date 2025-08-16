import { NavLink } from "react-router-dom";


const Navbar = () => {
    return(
        <div className="px-3 py-2 flex justify-between text-[20px] shadow-md">
            <h1 className="font-bold">Cars.XL</h1>
            <ul className="flex gap-3">
                <li><NavLink to="/" className={({isActive}) => isActive? "text-red-500" : ""}>All Cars</NavLink></li>
                <li><NavLink to="/create" className={({isActive}) => isActive? "text-red-500" : ""}>Create</NavLink></li>
                <li><NavLink to="/delete" className={({isActive}) => isActive? "text-red-500" : ""}>Delete</NavLink></li>
            </ul>
        </div>
    )
}

export default Navbar;