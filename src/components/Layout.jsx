import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ToggleButton from "./ToggleButton";
import { useState } from "react";
import User from "../pages/User";
import Admin from "../pages/Admin";

export default function Layout ()
{
    const [view, setView] = useState("");

    return (
        <div>
            <Navbar />
            <div>
                <Outlet />
            </div>
            <div className="flex justify-center items-center mt-10 gap-10">
                <ToggleButton onClick={() => {
                    setView("user");
                }}>
                    <div>
                        <p>User Home View</p>
                    </div>
                </ToggleButton>
                <ToggleButton onClick={() => {
                    setView("admin");
                }}>
                    <div>
                        <p>Admin Home View</p>
                    </div>
                </ToggleButton>
            </div>

            {view === "user" && <User />}
            {view === "admin" && <Admin />}
        </div>
    );
}