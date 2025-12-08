// ready to use react component
// Outlet เป็นเหมือนที่ปล่อยของ เป็นการ mark ที่เอาไว้ก่อนว่า component ของเราจะมาปรากฏที่นี่ ซึ่ง user จะไม่เห็น Outlet
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout ()
{
    return (
        <div>
            {/* ต้องการให้ Navbar อยู่ข้างบนการแสดงผลของ Outlet (ส่วน body ที่ user มองเห็น) */}
            <Navbar />
            <div>
                <Outlet />
            </div>
        </div>
    );
}