import React from "react";

const Give = () => {
  return (
    <>
      <div className=" px-6 md:px-12  flex flex-col justify-center items-center ">
        <div data-nav-theme="light" className="pt-40 pb-10">
          <h1 className="font-primary text-center text-6xl max-lg:text-4xl max-md:text-2xl max-sm:text-lg  text-[#1e1e1e] font-bold">
            Generosity Births More
          </h1>
          <p className="text-center text-lg max-md:text-md  font-primary font-medium text-[#1e1e1e] pt-10 max-md:pt-5 max-w-lg mx-auto ">
            Your generosity helps bring God's love to people across the world.
          </p>
        </div>
      </div>
      <div className="py-10 px-6 md:px-12 bg-[#1a699c]">
        <h1 className="text-center text-5xl font-bold font-primary text-white">Ways To Give</h1>
      </div>
    </>
  );
};

export default Give;
