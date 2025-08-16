import axios from "axios";
import { useEffect, useState } from "react";

const API = "http://localhost:5000/products";

interface CarInterface {
  _id: string;
  name: string;
  description: string;
  price: number;
  img: string;
}

const Delete = () => {
  const [cars, setCars] = useState([]);

  const handelDelete= async (_id: string)=>{
    try {
        await axios.delete(`${API}/${_id}`)
        GetData()
    } catch (error) {
        console.log(error)
    }
  }

  
  const GetData = async () => {
    try {
      const data = await axios.get(`${API}`);
      setCars(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div className="mt-10">
      <div className="grid grid-cols-2">
        {cars.map((c: CarInterface) => (
          <div
            key={c._id}
            className="flex flex-col items-center shadow-md  p-4 rounded bg-gray-50"
          >
            <img src={c.img} alt={c.name} className="w-[60%] object-cover" />
            <h1>{c.name}</h1>
            <p className="text-sm">{c.description}</p>
            <h2 className="text-green-500 font-bold">{c.price}$</h2>
            <button onClick={()=> handelDelete(c._id)} className="px-1 rounded-md bg-red-500 text-white">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Delete;
