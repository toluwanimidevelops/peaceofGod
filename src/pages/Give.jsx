import React, { useState } from "react";
import data from "../assets/data";

const TermData = [
  { key: "Tithe", value: "tithe" },
  { key: "Offering", value: "Offering" },
  { key: "Church Project", value: "Church Project" },
];

const ACCOUNT_NAME = "Peace of God Apostolic and Prophetic Ministries";

const Accounts = [
  {
    bank: "First Bank",
    currency: "USD",
    number: "2047931628",
    logo: data.FirstBank,
  },
  {
    bank: "First Bank",
    currency: "GBP",
    number: "2047932010",
    logo: data.FirstBank,
  },
  {
    bank: "First Bank",
    currency: "Naira",
    number: "2046774837",
    logo: data.FirstBank,
  },
  {
    bank: "Gt Bank",
    
    number: "0004870930",
    logo: data.GtBank,
  },
];

const CopyIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AccountCard = ({ account }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(account.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="p-px rounded-2xl bg-linear-to-br from-[#1a699c] to-[#a3c520]">
      <div className="h-full bg-white rounded-2xl p-5 md:p-6">
        <div className="flex items-center gap-3">
          {account.logo && (
            <img
              src={account.logo}
              alt={`${account.bank} logo`}
              className="w-8 h-8 rounded object-contain"
            />
          )}
          <h3 className="text-lg md:text-xl font-primary text-[#1e1e1e]">
            {account.bank}
          </h3>
          <span className="text-xs font-secondary font-semibold px-2 py-0.5 rounded-full bg-[#1a699c]/10 text-[#1a699c]">
            {account.currency}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 mt-6">
          <p className="text-4xl md:text-5xl font-primary font-extrabold bg-linear-to-r from-[#111e6d] to-[#19669a] bg-clip-text text-transparent tracking-tight">
            {account.number}
          </p>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${account.bank} ${account.currency} account number`}
            className={`cursor-pointer shrink-0 p-2 rounded-lg transition-colors ${
              copied
                ? "text-green-600 bg-green-50"
                : "text-[#1e1e1e] hover:bg-gray-100"
            }`}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>

        <p className="mt-6 text-lg md:text-xl font-primary font-medium text-[#1e1e1e]">
          {ACCOUNT_NAME}
        </p>
      </div>
    </div>
  );
};

const Give = () => {
  const [tabFilter, setTabFilter] = useState("");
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
        <h1 className="text-center text-5xl max-md:text-xl font-bold font-primary text-white">
          Ways To Give
        </h1>
        <p className="text-center text-lg max-md:text-md  font-primary font-medium text-white pt-10 max-md:pt-5 max-w-lg mx-auto ">
          Trust God with your finances by giving your first 10% back to Him.
        </p>
        <div
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="h-20 w-5xl mt-5 max-w-full   px-6 md:px-12 mx-auto"
        >
          <div className="h-full   bg-white/10 border border-white/30 shadow-md  backdrop-blur-sm rounded-2xl  w-full">
            <div className="h-full bg-white/30 border border-white/30 flex gap-1 justify-between items-center p-2.5  backdrop-blur-sm rounded-2xl  w-full">
              {TermData.map((e) => {
                const active = e.value === tabFilter;
                return (
                  <button
                    key={e.key}
                    className={`w-full max-md:text-xs font-medium text-sm max-w-4xs p-2 rounded-lg flex items-center justify-center h-full  text-center font-secondary ${active ? "bg-white shadow-md  text-gray-500" : " text-gray-700"} cursor-pointer`}
                    onClick={() => setTabFilter(e.value)}
                  >
                    {e.key}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-4xl font-bold font-primary text-[#1e1e1e]">
            Bank Transfer
          </h2>
          <p className="text-center font-secondary text-gray-600 mt-3 mb-10">
            Tap the copy icon to copy an account number.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Accounts.map((account) => (
              <AccountCard
                key={`${account.bank}-${account.currency}`}
                account={account}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Give;
