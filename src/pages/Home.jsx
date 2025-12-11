import { useState } from "react";
import ToggleButton from "../components/ToggleButton";
import User from "../pages/User";
import Admin from "../pages/Admin";

export default function Home ()
{
    const [view, setView] = useState("");

    return (
        <div className="flex flex-col justify-center items-center mt-20">
            <div>
                <h1 className="font-semibold text-4xl">Generation Thailand React - Assessment</h1>
            </div>

            <div>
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
        </div>
    );
}