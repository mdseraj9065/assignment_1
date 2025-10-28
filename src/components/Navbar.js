import {ApplicationContext} from "../context/applicationContext.js";
import { useContext } from "react";

export function Navbar(){
    const { appliedJobs } = useContext(ApplicationContext);

    return (
        <div>
            <nav className="bg-gray-900 py-4">
                <h2 className="text-3xl font-bold text-center text-white">Jobs Applied: {appliedJobs.length} </h2>
            </nav>
        </div>
    )
}