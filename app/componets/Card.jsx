import React from "react";
import Image from "next/image";
const Card = ({ img, title, discription }) => {
  return (
    <div
      id="card"
      className="max-w-[300px] relative hover:bg-blue-100 mb-15 m-auto   cursor-pointer text-gray-80 pb-5 inset-shadow-zinc-900 shadow-2xl bg-white rounded-md "
    >
      <Image
        src={img}
        className=" object-cover h-[220px] mt-0 m-auto rounded-t-md "
        alt=""
      />
      <div className=" pt-2 flex justify-center items-center flex-col space-y-1">
        <h1 className="text-2xl font-semibold text-gray-900  tracking-wider">
          {` ${title ? title : "Labratory"} `}
        </h1>
        <p className=" tracking-wide text-slate-600 text-center ">
          {` ${
            discription
              ? discription
              : "Lorem ipsum dolor sit amet, consectetur adipisicing elit."
          } `}
        </p>
        <a
          href=""
          className="text-blue-400  tracking-wide capitalize hover:text-gray-900"
        >
          See More
        </a>
      </div>
    </div>
  );
};

export default Card;
