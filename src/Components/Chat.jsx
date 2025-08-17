import React from "react";

const Chat = ({ pp, contact, msg, time, unreadMsgs, active }) => {
  return (
    //    chat container

    <div
      className={`flex justify-between items-center cursor-pointer w-full h-[85px] px-3 hover:bg-[#202d33] ${
        active ? "bg-[#202d33]" : ""
      }`}
    >
      {/* profilepicture  */}
      <img
        src={pp}
        alt="profile_picture"
        className="rounded-full w-[50px] mr-5"
      />
      {/* info container  */}
      <div className="flex justify-between border-t border-neutral-700 w-100 h-100 py-3">
        {/* contact name and message  */}
        <div className="flex flex-col justify-between text-white">
          <h3 className="font-medium mb-1">{contact}</h3>
          <p className={`text-sm ${unreadMsgs ? "text-neutral-400" : ""}`}>
            {msg}
          </p>
        </div>

        {/* time and number of messages */}
        <div className="flex flex-col justify-between items-end h-100 text-xs ">
          {/* time  */}
          <p className="text-emerald-500 min-w-[55px]">{time}</p>
          {/* number of messages  */}
          {unreadMsgs && (
            <div className="flex justify-center bg-emerald-500 rounded-[100%] w-[20px] h-[20px]">
              <p className="text-emerald-900 font-light text-sm">
                {unreadMsgs}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;
