import axios from "axios";
import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";

const API = "http://localhost:5000/products";

const Create = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [img, setImg] = useState("");

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await axios.post(API, {
        name,
        description,
        price,
        img,
      });

      toast.success("Phone successfully created!");

      setName("");
      setDescription("");
      setPrice(0);
      setImg("");
    } catch (error) {
      console.log("? Error creating product:", error);
      toast.error("Error creating product");
    }
  };

  return (
    <div className="mt-10">
      <form
        onSubmit={handleCreate}
        className="flex flex-col items-center justify-center gap-2"
      >
        <input
          className="border px-2 py-1 w-[300px] font-semibold rounded-md"
          type="text"
          placeholder="car Title"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border px-2 py-1 w-[300px] font-semibold rounded-md"
          type="text"
          placeholder="Car description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="border px-2 py-1 w-[300px] font-semibold rounded-md"
          type="number"
          placeholder="car price (USD)"
          name="price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          min={0}
        />

        <input
          className="border px-2 py-1 w-[300px] font-semibold rounded-md"
          type="url"
          placeholder="Car Image URL"
          name="img"
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />

        <button
          type="submit"
          className="border border-slate-500 px-2 py-1 w-[300px] bg-green-500 font-semibold rounded-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Create;
