import img1 from "@/public/hospital/Hospital1.jpg";
import img2 from "@/public/hospital/Hospital2.jpg";
import img3 from "@/public/hospital/Hospital3.jpg";
import img4 from "@/public/hospital/Hospital4.jpg";
import Image from "next/image";

const Slider = () => {
  const contnents = [
    {
      id: 1,
      img: img1,
      title: "Hospital Managment",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi voluptatibus, eveniet optio, accusamus perferendis assumenda harum praesentium quisquam, iure numquam quae earum odio accusantium exercitationem.",
      link: "https://www.example.com",
    },
    {
      id: 2,
      img: img2,
      title: "Hospital Managment",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi voluptatibus, eveniet optio, accusamus perferendis assumenda harum praesentium quisquam, iure numquam quae earum odio accusantium exercitationem.",
      link: "https://www.example.com",
    },
    {
      id: 3,
      img: img3,
      title: "Hospital Managment",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi voluptatibus, eveniet optio, accusamus perferendis assumenda harum praesentium quisquam, iure numquam quae earum odio accusantium exercitationem.",
      link: "https://www.example.com",
    },
    {
      id: 4,
      img: img4,
      title: "Hospital Managment",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi voluptatibus, eveniet optio, accusamus perferendis assumenda harum praesentium quisquam, iure numquam quae earum odio accusantium exercitationem.",
      link: "https://www.example.com",
    },
  ];
  return (
    <div className="w-full flex justify-content relative items-center">
      {contnents.map((contnent, index) => (
        <div className="w-full h-[80vh] ">
          <div className="absolute w-full h-full top-0 left-0 ">
            <Image src={contnent.img} className="w-full h-full object-cover" />
          </div>
          <div className="absolute px-20 bg-gray-800 opacity-80 w-full h-full text-white flex-col top-0 left-0 flex justify-center items-center text-2xl">
            <h2 className="w-full text-3xl font-bold tracking-wide mb-10 text-left">
              {contnent.title}
            </h2>
            <p className="text-lg tracking-wider text-gray-30000">
              {contnent.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slider;
