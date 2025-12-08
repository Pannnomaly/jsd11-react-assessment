import { useEffect, useState } from "react";

export default function FetchAPI ()
{
    // state variable
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Set ไม่ใช้ function แต่เป็น object จาก class เอาไว้เก็บข้อมูลแบบ key-value pair
    // Set การ access เข้าถึง data จะทำได้เร็วกว่า array ยิ่งข้อมูลเยอะ ยิ่งชัดว่า Set stored และ accessed ได้ไวกว่ามาก
    const [tickedItems, setTickedItems] = useState(new Set());

    // ให้รัน useEffect แค่ครั้งเดียวพอ เพราะเราโหลดข้อมูลเรียบร้อยแล้ว
    // คือการใส่ , [] ต่อท้ายเพื่อบอกว่ารันครั้งแรกครั้งเดียวพอนะ
    useEffect(() => {
        
        console.log("useEffect started 🟢");

        // anonymouse arrow function
        // ให้มันเป็น async เพราะเราต้องการให้มันเริ่มทำงานเลย โดยไม่ต้องการทำงานก่อนหน้าเสร็จแล้ว
        // เป็นการบอกให้ function นี้ run แบบ asynchronous นั่นคือไม่ต้องรอให้ function fetchData ทำงานเสร็จ ก็ไปทำ respose ต่อได้เลย
        const fetchData = async () => {
            // ใช้ try-catch เพื่อดัก error ถ้าไม่เกิดมันก็จะทำใน try
            try {
                // เป็น built-in function ของ JS
                // ("") คือ end point
                // เดี๋ยวเราจะเอา useEffect มาครอบอีกที เพราะเราอยากให้ user เห็น ui ของเราก่อน เช่น header nav bar ต่างๆ ถ้าจะโหลด fetch เลยมันจะทำให้เว็บของเราโหลดนาน อะไรที่เอามาให้ดูก่อนได้ก็เอามาเลย
                // await คือบอกว่า fetch ให้เสร็จก่อนแล้วค่อยไปต่อ เพราะเราต้องการข้อมูลไปใส่ใน response เพื่อแปลงเป็น .js ก่อนเอาไปทำต่อ
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");

                if (!response.ok)
                {
                    throw new Error(`HTTP error status: ${response.status}`);
                }

                // รอแปลงเป็น .js ก่อนแล้วค่อยไปต่อ
                const result = await response.json(); // แปลงจาก .json เป็น js เพราะไฟล์ที่เรา fetch มาเป็น .json
                setData(result); // ข้อมูลที่เราได้จาก API จริงๆ
                // console.log(data);
            } catch (error) { // catch error มันจะทำเมื่อเกิด error
                setError(error);
                console.log(error);
            } finally { // ไม่ว่าจะ try หรือ catch มันก็จะทำตรง finally อยู่ดี
                setLoading(false);
                console.log("useEffect finished 🔴");
            }
        };
        // เรียกใช้ fetchData
        fetchData();
    }, []);

    // console.log(data);

    // รับ id ของแต่ละ post
    const handleTick = (id) => {
        setTickedItems((prev) => {
            const newTickedItems = new Set(prev)
            // .has คือ built-in method ของ Set()
            // เป็นการบอกว่า ถ้า post นั้นมีการติ้ก id อยู่แล้วใน Set() มันจะทำการลบออก
            if (newTickedItems.has(id)) {
                newTickedItems.delete(id)
            } else {
                // ถ้าไม่มีการติ้ก มันก็จะเพิ่มการติ้กเข้าไปใน Set()
                newTickedItems.add(id)
            }
            return newTickedItems
        });
    }

    if (loading)
    {
        return <div>Loading data. . .</div>
    }

    if (error)
    {
        <div>
            Error: {error.message}
        </div>
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-center">Fetched Data from JSONPlaceholder</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item) => (
                <div key={item.id} className={`p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ${tickedItems.has(item.id) ? "bg-green-100 shadow-xl" : "bg-white"}`}>
                    <div className="flex justify-between items-start">
                    <h2 className="text-xl font-semibold mb-2 text-violet-700 pr-4">
                        {item.title}
                    </h2>
                    <input type="checkbox" onChange={() => handleTick(item.id)} checked={tickedItems.has(item.id)} />
                    </div>
                    <p className="text-gray-700 mt-2">{item.body}</p>
                </div>
                ))}
            </div>
        </div>
    );
}