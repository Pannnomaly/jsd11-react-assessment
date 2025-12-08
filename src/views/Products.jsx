import { useNavigate } from "react-router-dom";
import {products} from "../data/products";

export default function Products()
{
    // เป็น react hooks
    // react hooks จะต้องเก็บในตัวแปร
    const navigate = useNavigate();

    const handleViewDetails = (productId) => {
        navigate(`/products/${productId}`)
    };

    return (
        <div className="p-4 bg-white rounded-md shadow-md">
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* .map คือ loop ของทุกอย่างใน array นั้น */}
                {/* () => () คือ anonymous function แบบ return เป็น .jsx */}
                {/* แต่ถ้าเป็น () => {} คือการเขียน logic ไม่มีการ return เป็น .jsx */}
                {/* product คือแต่ละ object ที่อยู่ใน array เหมือนเป็นตัววิ่ง */}
                {products.map((product) => (
                    // div ครอบ product แต่ละชิ้น
                    // ให้ key = product.id เพือให้ react รับรู้ว่าของที่เรามี มี id อะไรบ้าง ซึ่งเป็นแบบ dynamic เหมือนเป็นการชี้ id ให้ชัดเจนว่าเราจะทำอะไรกับ id ไหน
                    // เหมือนเป็นการชี้เป้า เพื่อให้ react รู้ว่าจะทำงานกับอะไรดี
                    <div key={product.id} className="border p-4 rounded-md hover:shadow-lg transition">
                        <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <p className="text-gray-600 mb-4">ID: {product.id}</p>
                        {/* ต้องส่ง product.id เข้าไปด้วย ส่งไปที่ handleViewDetails ไปยัง productId เพื่อให้เอาไปใส่ใน ${productId} */}
                        <button onClick={() => handleViewDetails(product.id)} className="text-white bg-teal-500 px-4 py-2 rounded-md hover:bg-teal-700 transition">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}