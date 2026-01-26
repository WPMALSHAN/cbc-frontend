import { useState } from "react";

export default function Text() {
  const [count, netCount] = useState(150);
  const [name, getname] = useState("online");

  return (
    <div className="bg-accent h-screen flex flex-col justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 ">
        <button className="bg-red-500 text-white px-4 py-2 rounded mb-4 hover:bg-red-600" onClick={() => { netCount(count + 100)}}>
          Adding
        </button>

        <spam className="block text-gray-700 text-lg mb-4">
          The count is: {count}
        </spam>

        <button className="bg-red-500 text-white px-4 py-2 rounded mb-4 hover:bg-red-600" onClick={() => { netCount(count - 100)}}>
          NotAdding
        </button>
       
      </div>


      <div className="bg-white p-6 rounded-lg shadow-lg w-96 mt-10">

        <spam className="block text-gray-700 text-lg mb-4">
          The customer is: {name}
        </spam>


        <button className="bg-red-500 text-white px-4 py-2 rounded mb-4 hover:bg-red-600 gap-[20px]" onClick={() => { getname("online")}}>
          Online 
        </button>



        <button className="bg-red-500 text-white px-4 py-2 rounded mb-4 hover:bg-red-600 gap-[20px]" onClick={() => { getname("offline")}}>
          Offline
        </button>

        <button className="bg-red-500 text-white px-4 py-2 rounded mb-4 hover:bg-red-600 gap-[20px]" onClick={() => { getname("busy")}}>
          Busy
        </button>
       
      </div>








    </div>
  );
}
