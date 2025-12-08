import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail()
{
    // เป็นของ react router dom
    // และเป็น react hooks
    // มันจะไปเอาข้อมูลจาก url ของเรามาใช้ แล้วเราก็ destructure ของออกมาใช้
    // ในที่นี่มันจะไปเอา productId มาใช้ เพราะเราตั้ง :productId ไว้ที่ path: products/:productId
    // นั่นคือมันจะไปเอาตัวเลขมาเก็บไว้

    //นั่นคือใช้ useParams เพื่อไปดึงข้อมูล productId ออกมา
    const {productId} = useParams();

    // เราจะแทนของแต่ละชิ้นที่เจอว่า p
    // .find จะเจอของทุกๆ ชิ้นเลย แล้วมี p เป็นตัววิ่ง แล้วจะหาว่า p.id มันตรงกันกับ productId
    const product = products.find((p) => p.id === productId);

    return (
        <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>{product.id}</p>
        </div>
    );
}