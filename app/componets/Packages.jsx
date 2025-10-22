import Image from "next/image";
import { FcBusinesswoman } from "react-icons/fc";
import { MdPregnantWoman, MdCheck } from "react-icons/md";
import Image1 from "@/public/Image/women.webp";

const Packages = () => {
  return (
    <div className=" bg-[#e8f4fc] lg:p-20 px-5 flex justify-center items-center flex-col">
      <div className="text-center flex flex-col justify-center items-center">
        <div className="lg:text-6xl text-4xl pt-20 font-semibold mb-10 tracking-wide">
          Health Checkup Plans
        </div>
        <div className="lg:text-2xl text-xl text-gray-600 text-center tracking-wider lg:mb-5 mb-10 max-w-[600px]">
          They live in Bookmarksgrove right at the coast of the Semantics, a
          large language ocean named flows.
        </div>
        <div className="flex justify-center items-center rounded-lg shadow-xl space-x-10 mb-20 text-lg lg:tracking-wide font-semibold text-gray-800 bg-white px-5 py-3">
          <div className="bg-[#05a1ff] rounded-md px-5 text-white py-3">
            <a className="" href="">
              Womens Health
            </a>
          </div>
          <div className="">
            <a href="">Cancer Tretment</a>
          </div>
          <div className="">
            <a href="">Childs Vacination</a>
          </div>
        </div>
      </div>
      <div className="flex justify-center flex-col lg:flex-row  items-center mb-20 space-x-5">
        <div className="max-w-[580px]  flex-1 mb-10 lg:mb-2">
          <Image className="w-full" src={Image1} alt="A picture of  women" />
        </div>
        <div className="flex-1">
          <div className="text-7xl text-white rounded-[60px] bg-[#05a1ff] inline-block p-4 mb-10">
            <MdPregnantWoman />
          </div>
          <div className="text-5xl mb-15 font-semibold ">
            Women Health Checkup
          </div>
          <div className="text-2xl mb-15 tracking-wider max-w-[600px] leading-10">
            A wonderful serenity has taken possession of my entire soul, like
            these sweet mornings of spring.
          </div>
          <ul>
            <li className="text-xl flex items-center font-semibold pb-10">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Complete Blood Count with ESR
            </li>
            <li className="text-xl flex items-center font-semibold pb-10">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Lipid Profile, Live Profile, Kidney Profile
            </li>
            <li className="text-xl flex items-center font-semibold pb-10">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              USG Abdomen with Pelvis, Mammography
            </li>
          </ul>
          <div className="bg-[#05a1ff] px-8 py-4 inline-block rounded-md ml-18 text-white text-xl font-semibold">
            <a href="">Take and Appointement</a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Packages;
