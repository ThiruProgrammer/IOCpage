import { useState } from "react";
import "./App.css";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { TiTick } from "react-icons/ti";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import telesocial from "./assets/telegram.png";
import Xicon from "./assets/Xicon.png";

function App() {
  const [showoption, setShowoption] = useState(false);
  const [showoptiontwo, setshowoptiontwo] = useState(false);
  const [showoptionthree, setshowoptionthreeo] = useState(false);
  const [showoptionfour, setshowoptionfour] = useState(false);
  const [showoptionfive, setshowoptionfive] = useState(false);
  return (
    <div className="mx-[60px] text-white  mt-[32px] ">
      <div className="main-gradient"></div>
      <img src="/logo.png" alt="" className="mb-[40px] " />

      <div>
        <h2 className="text-[32px] font-extrabold ">Create Fixed-Price ICO</h2>
        <p className="font-semibold text-base text-[#FFFFFF99]/60 mb-10 ">
          Creator-only setup. Configure your raise and preview key stats
        </p>
        <div className="flex justify-between card-slider-main ">
          <p className="text-sm">Available on</p>
          <div className="flex gap-10  ">
            <div className="flex gap-2 items-center ">
              <p className="text-sm font-normal ">Binance Smart Chain</p>
              <img src="/icon1.png" alt="" />
              <img src="/icon2.png" alt="" />
            </div>
            <div className="flex gap-2 items-center ">
              <p className="text-sm font-normal ">Solana</p>
              <img src="/icon2.png" alt="" />
              <img src="/icon4.png" alt="" />
            </div>
          </div>
        </div>

        <section className="mt-[40px] flex  gap-6 ">
          <div className="sale-configure  ">
            <h4 className="font-bold text-base mb-[16px] ">
              Sale Configuration
            </h4>
            <div className="flex gap-4 ">
              <div className="w-full ">
                <p className="text-sm">Token Name </p>
                <p className="h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] text-base font-bold rounded-2xl w-full ">
                  token
                </p>
              </div>
              <div className="w-full ">
                <p className="text-sm">Ticker </p>
                <p className="h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] text-base font-bold rounded-2xl w-full ">
                  TKN
                </p>
              </div>
              <div className="w-full ">
                <p className="text-sm"> Chain </p>
                <div className="flex relative items-center  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full">
                    <div
                  onClick={() => setshowoptionfive(!showoptionfive)}
                  className="flex cursor-pointer  items-center  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full"
                >
                  <p className="text-base font-bold  ">SOL </p>
                  {showoptionfive ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </div>

                   <div>
                  {showoptionfive && (
                    <div className="bg-[#121315] p-6 flex flex-col gap-3 mt-1 left-0 top-[50px] rounded-2xl border absolute w-full  border-[#EAEAFF29]/16  z-20">
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                       Bitcoin
                      </p>
                      <div className="flex items-center  justify-between ">
                        Etherium{" "}
                        <TiTick className="bg-[#00bbff] h-[17px] w-[17px]  text-black rounded-full " />
                      </div>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        SUI
                      </p>
                     
                    </div>
                  )}
                </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-4  ">
              <div className="w-full ">
                <p className="text-sm"> Currency </p>
                <div className="flex items-center relative justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full">
                   <div
                  onClick={() => setshowoptionfour(!showoptionfour)}
                  className="flex cursor-pointer  items-center  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full"
                >
                  <p className="text-base font-bold  ">SOL </p>
                  {showoptionfour ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </div>
                    <div>
                  {showoptionfour && (
                    <div className="bg-[#121315] p-6 flex flex-col gap-3 mt-1 left-0 top-[50px] rounded-2xl border absolute w-full  border-[#EAEAFF29]/16  z-20">
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                       Bitcoin
                      </p>
                      <div className="flex items-center  justify-between ">
                        Etherium{" "}
                        <TiTick className="bg-[#00bbff] h-[17px] w-[17px]  text-black rounded-full " />
                      </div>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        SUI
                      </p>
                     
                    </div>
                  )}
                </div>
                </div>
              </div>
              <div className="w-full ">
                <p className="text-sm">Hard cap (SOL) </p>
                <p className="h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] text-base font-bold rounded-2xl w-full ">
                  TKN
                </p>
                <span className="font-normal mt-1 text-[10px] text-[#FFFFFF99]/60  whitespace-nowrap ">
                  Soft cap auto-sets to 70%:{" "}
                  <span className="text-white font-medium  ">700 SOL</span>
                </span>
              </div>
              <div className="w-full ">
                <p className="text-sm">Price per token (SOL) </p>
                <p className="h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] text-base font-bold rounded-2xl w-full ">
                  0.0000010562742
                </p>
                <span className="font-normal mt-1 text-[10px] text-[#FFFFFF99]/60 ">
                  Derived: hard-cap - 950,000,000
                </span>
              </div>
            </div>

            <div className="flex gap-4 mt-4 ">
              <div className="w-full">
                <p className="text-sm"> Category </p>
                <div className="flex  items-center relative  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full">
                   <div
                  onClick={() => setshowoptionthreeo(!showoptionthree)}
                  className="flex cursor-pointer  items-center  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full"
                >
                  <p className="text-base font-bold  ">Crypto </p>
                  {showoptionthree ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </div>
                  {/* <IoIosArrowDown /> */}
                   <div>
                  {showoptionthree && (
                    <div className="bg-[#121315] p-6 top-[50px] left-0  flex flex-col gap-3 mt-1 rounded-2xl border absolute w-full  border-[#EAEAFF29]/16  z-20">
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        3 hours
                      </p>
                      <div className="flex items-center  justify-between ">
                        Launch Now{" "}
                        <TiTick className="bg-[#00bbff] h-[17px] w-[17px]  text-black rounded-full " />
                      </div>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        6 hours
                      </p>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        12 hours
                      </p>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        24 hours
                      </p>
                    </div>
                  )}
                </div>
                </div>
              </div>
              <div className="w-full">
                <p className="text-sm">SOL price (USD)  </p>
                <p className="h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] text-base font-bold rounded-2xl w-full ">
                  150
                </p>
              </div>
              <div className="relative w-full">
                <p className="text-sm"> Start in </p>
                <div
                  onClick={() => setShowoption(!showoption)}
                  className="flex cursor-pointer  items-center  justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full"
                >
                  <p className="text-base font-bold  ">1 hour </p>
                  {showoption ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </div>
                <div>
                  {showoption && (
                    <div className="bg-[#121315] p-6 flex flex-col gap-3 mt-1 rounded-2xl border absolute w-full  border-[#EAEAFF29]/16  z-20">
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        3 hours
                      </p>
                      <div className="flex items-center  justify-between ">
                        Launch Now{" "}
                        <TiTick className="bg-[#00bbff] h-[17px] w-[17px]  text-black rounded-full " />
                      </div>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        6 hours
                      </p>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        12 hours
                      </p>
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        24 hours
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex mt-4 gap-4 ">
              <div className="w-full relative ">
                <p className="text-sm"> Duration </p>
                <div
                  onClick={() => setshowoptiontwo(!showoptiontwo)}
                  className="flex  items-center   justify-between h-12 bg-[#1B1C1D] mt-1  py-[12px] px-[16px] rounded-2xl w-full "
                >
                  <p className="text-base font-bold  ">1 day </p>
                  {showoptiontwo ? (
                    <IoIosArrowUp className="cursor-pointer " />
                  ) : (
                    <IoIosArrowDown className="cursor-pointer " />
                  )}
                </div>
                <span className="font-normal mt-1 text-[10px] text-[#FFFFFF99]/60 ">
                  Starts in 1 hour. Ends in 1 day.
                </span>
                <div>
                  {showoptiontwo && (
                    <div className="bg-[#121315] p-6 flex flex-col gap-3 mt-1 rounded-2xl border absolute w-full border-[#EAEAFF29]/16  z-20">
                      <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        1 day{" "}
                      </p>
                      <div className="flex items-center  justify-between ">
                        12 hours{" "}
                        <TiTick className="bg-[#00bbff] h-[17px] w-[17px]  text-black rounded-full " />
                      </div>
                      {/* <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        2 days{" "}
                      </p>
                        <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        3 days{" "}
                      </p>
                        <p className="font-medium text-base cursor-pointer  text-[#FFFFFFB8]/72   ">
                        4 days{" "}
                      </p> */}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex mt-4 gap-4 ">
              <button className="bg-[#102732] h-8 w-full rounded-lg text-[12px] font-medium ">
                Starts in 1 hour
              </button>
              <button className="bg-[#102732] h-8 w-full rounded-lg text-[12px] font-medium ">
                Starts in 1 hour
              </button>
              <button className="bg-[#102732] h-8 w-full rounded-lg text-[12px] font-medium ">
                Starts in 1 hour
              </button>
            </div>
          </div>

          <div className="sale-configure  ">
            <h4 className="font-bold text-base mb-[16px] ">
              Sale Configuration
            </h4>
            <div className="flex gap-4 ">
              <div className="w-full ">
                <h5 className="text-sm mb-1 ">Projectlogo</h5>
                <div className="btn-project-main ">
                  <button className="bg-[#112833] cursor-pointer text-[16px] font-bold text-[#00BBFF] w-[84px] h-[36px] rounded-xl  ">
                    upload{" "}
                  </button>
                </div>
              </div>
              <div className="w-full ">
                <h5 className="text-sm mb-1 ">Header image</h5>
                <div className="btn-project-main ">
                  <button className="bg-[#112833] text-[16px] cursor-pointer font-bold text-[#00BBFF] w-[84px] h-[36px] rounded-xl  ">
                    upload{" "}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-4 ">
              <div className="w-full ">
                <h5 className="text-sm mb-1 flex items-center gap-2.5 ">
                  Promo banner{" "}
                  <div className="relative group ">
                    <HiOutlineQuestionMarkCircle
                      className="h-[17px] w-[17px] rounded-full text-black hover:cursor-help  "
                      style={{ fill: "#FFFFFF99" }}
                    />
                    <div className="absolute invisible hover-text1 group-hover:visible bg-gray-900 text-white text-xs rounded p-2  left-4 -top-16   z-50">
                      Engaging image for your project. Shown at the bottom;
                      editable later. Choose banner or video (one). Recommended
                      1200×400.
                    </div>
                  </div>
                </h5>
                <div className="btn-project-main ">
                  <button className="bg-[#112833] text-[16px]  cursor-pointer font-bold text-[#00BBFF] w-[84px] h-[36px] rounded-xl  ">
                    upload{" "}
                  </button>
                </div>
              </div>
              <div className="w-full ">
                <h5 className="text-sm mb-1 flex items-center gap-2.5   ">
                  Promo video
                  <div className="relative group ">
                    <HiOutlineQuestionMarkCircle
                      className="h-[17px] w-[17px] rounded-full text-black hover:cursor-help  "
                      style={{ fill: "#FFFFFF99" }}
                    />
                    <div className="absolute invisible hover-text group-hover:visible bg-gray-900 text-white text-xs rounded p-2  -top-16   z-50">
                      Engaging image for your project. Shown at the bottom;
                      editable later. Choose banner or video (one). Recommended
                      1200×400.
                    </div>
                  </div>
                </h5>
                <input
                  type="text "
                  placeholder="https://youtube..."
                  className="rounded-2xl bg-[#1C1C1E] w-full  border-0  px-[16px] py-[12px] "
                  style={{ outline: "none" }}
                />
                <p className="font-normal mt-1 text-[10px] text-[#FFFFFF99]/60 ">
                  We store only the video ID. Youtube links only
                </p>
              </div>
            </div>

            <div className=" mt-4 ">
              <h5 className="text-sm mb-1  ">Description </h5>
              <textarea
                className="w-full h-[100px] py-[12px] px-[16px] rounded-2xl bg-[#1C1C1E] "
                placeholder="Short description of your token " style={{outline:'none'}}
              ></textarea>
            </div>

            <div className="flex gap-4 mt-4 ">
              <div className="w-full ">
                <h5 className="text-sm mb-1   ">Websie URL</h5>
                <input
                  type="text "
                  placeholder="https://"
                  className="rounded-2xl bg-[#1C1C1E]  border-0  w-full px-[16px] py-[12px] "
                  style={{ outline: "none" }}
                />
              </div>
              <div className="w-full ">
                <h5 className="text-sm mb-1   ">X</h5>
                <input
                  type="text "
                  placeholder="https://x.com/your handle"
                  className="rounded-2xl bg-[#1C1C1E] w-full  border-0  px-[16px] py-[12px] "
                  style={{ outline: "none" }}
                />
              </div>
            </div>

            <div className="flex gap-4 mt-4 ">
              <div className="w-full ">
                <h5 className="text-sm mb-1   ">Telegram</h5>
                <input
                  type="text "
                  placeholder="https://t.me/yourchannel"
                  className="rounded-2xl bg-[#1C1C1E] w-full  border-0  px-[16px] py-[12px] "
                  style={{ outline: "none" }}
                />
              </div>
              <div className="w-full ">
                <h5 className="text-sm mb-1   ">Discord</h5>
                <input
                  type="text "
                  placeholder="https://discord.gg/yourinvite"
                  className="rounded-2xl bg-[#1C1C1E]  border-0  w-full px-[16px] py-[12px] "
                  style={{ outline: "none" }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="creator-summary-div  ">
          <h4>Creator Summary </h4>
          <div className="hard-cap-main">
            <p className="font-normal text-base text-[#FFFFFF99]/60  text-center ">
              Token{" "}
            </p>
            <p className="font-semibold text-[28px]  text-center">
              1.000 SOL ($150,000){" "}
            </p>
          </div>
          <div className="flex gap-4 ">
            <div className="hard-cap-main">
              <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                {" "}
                Total raise at hard cap
              </p>
              <p className="font-extrabold  text-[20px]  "> My Token (TKN) </p>
            </div>
            <div className="hard-cap-main">
              <div className="flex items-center justify-between ">
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  Tokens sold{" "}
                </p>
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  Capped at 950M{" "}
                </p>
              </div>
              <p className="font-extrabold  text-[20px]  "> 950M / 950M </p>
            </div>
          </div>

          <div className="flex gap-4 mt-4 ">
            <div className="hard-cap-main">
              <div className="flex items-center justify-between ">
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  Price per token{" "}
                </p>
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  Derived: hard-cap - 950M{" "}
                </p>
              </div>
              <p className="font-extrabold  text-[20px]  ">
                {" "}
                0.0000010562742 SOL{" "}
              </p>
            </div>
            <div className="hard-cap-main">
              <div className="flex items-center justify-between ">
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  Soft cap{" "}
                </p>
                <p className="font-normal text-base text-[#FFFFFF99]/60  ">
                  {" "}
                  700 SOL{" "}
                </p>
              </div>
              <p className="font-extrabold  text-[20px]  ">70% of hard cap </p>
            </div>
          </div>
        </section>

        <div
          className=" border-b border-b-[1px] border-b-[#FFFFFF1F]/12  "
          style={{ paddingBottom: 40 }}
        >
          <section className="creator-summary-div    ">
            <div className="flex items-center justify-between ">
              <p className="text-base text-[#FFFFFF99]/60 font-normal  pr-5 ">
                Design-only preview. The creating wallet will be the payout and
                authority in contracts. No wallet inputs here.{" "}
              </p>
              <div className="flex items-center">
                <button className=" w-[120px] h-[44px] rounded-2xl text-black font-bold bg-white  text-sm  ">
                  Export JSON
                </button>
                <button className="w-[120px] h-[44px] rounded-2xl text-white font-bold bg-[#00BBFF] text-sm  ml-[16px] ">
                  Continue
                </button>
              </div>
            </div>
          </section>
        </div>

        <footer className="flex  justify-between items-center mb-[40px] pt-[24px] ">
          <img src="/logo.png" alt="" className=" h-[32px] w-[115px] " />
          <div className="flex   gap-4  items-center">
            <img src={Xicon} alt="" />
            <img src={telesocial} alt="" />
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
