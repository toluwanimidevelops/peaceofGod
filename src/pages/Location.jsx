import React from "react";
import { FaClock } from "react-icons/fa";
import { TbClock, TbClockOff } from "react-icons/tb";
import { GeneralButton } from "../components/global/Button";
import { FaMapLocation } from "react-icons/fa6";
import { BiMap } from "react-icons/bi";
import data from "../assets/data";
import { HiOutlinePhone } from "react-icons/hi";
import { address } from "framer-motion/client";

const Location = () => {
  const locations = [
    {
      name: "Surulere (Headquaters)",
      address: "1A, Akobi crescent, Surulere Lagos",
      phone1: "08023155211",
      phone2: "0703002355",
      country: "Nigeria",
    },
    {
      name: "Badagry Branch (Oke Adura)",

      phone1: "08023155211",
      phone2: "0703002355",
      country: "Nigeria",
    },
    {
      name: "Ibeju Lekki",
      address:
        " Cele Imadu Behind Baba Elefo House, Awoyaya Ibeju Lekki-Lagos.",
      phone1: "08023155211",
      phone2: "07030023555",
      country: "Nigeria",
    },
    {
      name: "Ikeja Branch",
      address:
        "@ Ivory Music House, Alhaja Asabi Close Street CBD Alausa, Ikeja 2nd Floor.",
      phone1: "08023155211",
      phone2: "07030023555",
      country: "Nigeria",
    },
    {
      name: "Ikorudu Branch",
      address: "19, Olawale Ogunlowo Street, Bayeku Ikorodu Lagos.",
      phone1: "08023155211",
      phone2: "07030023555",
      country: "Nigeria",
    },
  ];
  return (
    <div>
      <div
        data-nav-theme="light"
        className=" px-6 md:px-12  flex flex-col justify-center items-center py-30"
      >
        <p className="inlines-flex min-h-8 bg-blue-50 w-fit mb-5 items-center justify-center rounded-full border border-[#c5d51a]  px-4 py-2 text-xs md:text-sm leading-none text-[#1e1e1e]">
          Find a location near you
        </p>
        <h1
          className={`font-primary mb-2 text-[#1e1e1e]  text-center   leading-[1.3] text-[60px] max-md:text-[30px] font-bold`}
        >
          Find An Expression <br />
          <span className="text-[#c5d51a] bg-linear-to-br from-[#101e6d] to-[#154284] p-1 px-4 rounded-md">
            Near You.
          </span>
        </h1>
        <p className="max-w-2xl  text-[#1e1e1e] py-2 mx-auto text-md max-sm:text-sm max-md:max-w-sm md:text-lg font-secondary text-center">
          Wherever you are in the world, there's a place at the table for you.
          Search by city or browse all our expressions below.
        </p>
        <div className="w-full max-w-6xl py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto">
          <div className="min-h-95 flex flex-col p-5 justify-between border border-blue-200 hover:scale-3d bg-white   rounded-2xl">
            <div className="flex items-start justify-between">
              {/* Location Button  */}
              <div className="size-10 bg-linear-to-r from-[#101e6d] to-[#c5d51a] rounded-md  flex justify-center items-center">
                <BiMap size={20} color="white" />
              </div>
              {/* Country / Online */}
              <p className="inlines-flex min-h-8 bg-blue-50 w-fit mb-5 items-center justify-center rounded-full border border-[#c5d51a]  px-4 py-2 text-xs md:text-sm leading-none text-[#1e1e1e]">
                Global
              </p>
            </div>
            <div className="flex gap-1 flex-col">
              <h3 className="font-primary text-[#1e1e1e] text-md md:text-lg lg:text-2xl font-bold">
                Online
              </h3>
              <p className="font-primary py-2 font-medium">
                Stream from anywhere
              </p>
              <div className="flex gap-2 py-2 items-center">
                <TbClock width={1} size={15} />
                <p className="font-secondary text-xs">Live every Sunday</p>
              </div>
              <div className="pt-5 mt-2 border-t border-blue-200">
                <button
                  // onClick={action}
                  className={`w-full  text-[#1E1E1E] flex items-center justify-center gap-2 bg-[#c5d51a]  font-secondary text-[15px] max-md:text-[14px]  max-lg:text-[16px] max-sm:text-[12px]  px-6 max-lg:px-6 max-md:px-5 max-sm:px-3 duration-700 cursor-pointer rounded-md py-3`}
                >
                  Join us this Sunday
                </button>
              </div>
            </div>
          </div>
          {/*  */}
          {locations.map((item, i) => {
            return (
              <div
                key={i}
                className="min-h-95 relative flex flex-col p-5 justify-between border border-blue-200 hover:scale-3d bg-linear-to-tl from-[#101e6d] to-[#01142b]  rounded-2xl"
              >
                <div className="absolute z-10 flex justify-center items-center top-0 left-0 w-full h-full ">
                  <img
                    src={data.Logo}
                    className="  h-[80%] opacity-25"
                    alt=""
                  />
                </div>
                <div className="flex items-start relative z-20 justify-between">
                  {/* Location Button  */}
                  <div className="size-10 bg-linear-to-br from-[#101e6d] to-[#154284] rounded-md  flex justify-center items-center">
                    <BiMap size={20} color="white" />
                  </div>
                  {/* Country / Online */}
                  <p className="inlines-flex min-h-8 bg-blue-50 w-fit mb-5 items-center justify-center rounded-full border border-[#c5d51a]  px-4 py-2 text-xs md:text-sm leading-none text-[#1e1e1e]">
                    {item.country}
                  </p>
                </div>
                <div className="flex gap-1 flex-col relative z-20">
                  <h3 className="font-primary text-white capitalize text-md md:text-lg lg:text-2xl font-bold">
                    {item.name}
                  </h3>
                  {item.address && (
                    <p className="font-primary text-white py-2 font-medium">
                      {item.address}
                    </p>
                  )}

                  <div className="flex gap-2 pb-2 items-center">
                    <HiOutlinePhone width={1} color="white" size={15} />
                    <p className="font-secondary text-white text-xs">
                      {item.phone1}
                    </p>
                    <HiOutlinePhone width={1} color="white" size={15} />
                    <p className="font-secondary text-white text-xs">
                      {item.phone2}
                    </p>
                  </div>

                  <div className="pt-3  border-blue-200">
                    <button
                      // onClick={action}
                      className={`w-full  text-[#1E1E1E] flex items-center justify-center gap-2 bg-[#c5d51a]  font-secondary text-[15px] max-md:text-[14px]  max-lg:text-[16px] max-sm:text-[12px]  px-6 max-lg:px-6 max-md:px-5 max-sm:px-3 duration-700 cursor-pointer rounded-md py-4`}
                    >
                      Join us this Sunday
                    </button>
                  </div>
                </div>

                {/*  */}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Location;
