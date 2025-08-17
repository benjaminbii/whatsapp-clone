import React from "react";

const Message = ({ msg, time, isLink, img, sent }) => {
  return (
    // Full width container for proper alignment
    <div
      className={`flex w-full my-1 ${sent ? "justify-end" : "justify-start"}`}
    >
      {/* message bubble */}
      <div
        className={`flex justify-center items-center rounded-md w-fit max-w-[70%]
       ${sent ? "bg-[#005c4b]" : "bg-[#202d33]"}`}
      >
        {img ? (
          <div className="relative w-100 p-2">
            <img
              src={img}
              alt="img_message"
              className="rounded-md max-w-[270px] w-100"
            />
            <p className="absolute right-2 bottom-3 text-[#8796a1] text-[10px] min-w-[50px]">
              {time}
            </p>
          </div>
        ) : (
          <div
            className="flex justify-between items-end max-w-[410px] p-2"
            style={{ wordBreak: "break-word" }}
          >
            {isLink ? (
              <a
                href={msg}
                target="blank"
                className="text-[#53beec] hover:text-[#53beec] focus:text-[#53beec] active:text-[#53beec] text-sm underline hover:underline mr-3"
              >
                {msg}
              </a>
            ) : (
              <p className="text-white text-sm mr-2">{msg}</p>
            )}
            <p className="text-[#8796a1] text-[10px] min-w-[50px]">{time}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
