import { MdPregnantWoman, MdCheck } from "react-icons/md";
const Qualitys = () => {
  return (
    <div className="bg-[#006bff]  lg:flex-row flex-col-reverse  md:px-20 px-5 lg:py-40 pt-15 pb-30 text-white flex justify-center items-center ">
      <div className="flex-1  flex justify-center items-center">
        <div className=" rounded-3xl mt-8 bg-white py-20 px-5 md:px-15 text-black inline-block">
          <div className="text-4xl font-semibold mb-8">Why Choose us ?</div>
          <ul>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Patient-Centric Approach
            </li>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Focused Leadership
            </li>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Cutting-Edge Technology
            </li>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Transparent Pricing
            </li>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Complete Blood Count with ESR
            </li>
            <li className="text-xl flex items-center tracking-wider  pb-8">
              <MdCheck className="bg-[#05a1ff] mr-5 p-1 rounded-2xl text-white text-3xl inline-block " />{" "}
              Safety First Quality Must
            </li>
          </ul>
        </div>
      </div>

      <div className="flex-1 mb-10">
        <div className="lg:text-6xl text-4xl leading-13 font-bold max-w-[720px] lg:leading-20 lg:mb-10 mb-5">
          Dedicated to provide best the treatment.
        </div>
        <div className="lg:text-3xl text-xl text-blue-200 tracking-wide max-w-[720px] mb-10 font-semibold ">
          They live in Bookmarksgrove right at the coast of the Semantics, a
          large language ocean. A small river named Duden flows by their place
          and supplies it.
        </div>
        <div className="border-4 hover:bg-white hover:text-[#05a1ff] duration-300 transition-all ease-in-out border-white rounded-sm py-5 px-10 inline-block text-xl tracking-widest font-semibold capitalize">
          Take an Appointement
        </div>
      </div>
    </div>
  );
};
export default Qualitys;
