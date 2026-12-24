import React from "react";
import { IoMdReturnRight } from "react-icons/io";

function Hajj() {
  return (
    <div className="relative text-xl bg-[#f8ebd5] text-[#2e424d] px-[100px] py-10">
      <div className="bg-[#e49733] py-5 flex justify-between my-10 rounded-md px-10">
        <h1 className=" text-[#2e424d] text-center  font-bold text-2xl">
          হজ্জ
        </h1>
        <IoMdReturnRight size={40} />
      </div>
      <div>Comming soon....</div>
    </div>
  );
}

export default Hajj;
