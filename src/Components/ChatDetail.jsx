import React, { useEffect, useRef, useState } from "react";
import RoundedBtn from "./Common/RoundedBtn";
import { MdSearch } from "react-icons/md";
import { HiDotsVertical } from "react-icons/hi";
import { cs1 } from "../assets/whatsapp";
import { BiHappy } from "react-icons/bi";
import { AiOutlinePaperClip } from "react-icons/ai";
import { BsFillMicFill } from "react-icons/bs";
import { MdSend } from "react-icons/md";
import { messagesData } from "../data/whatsapp";
import Message from "./Message";
import { getTime } from "../Logic/whatsapp";

const ChatDetail = () => {
  const [messages, setMessages] = useState(messagesData);
  const [typing, setTyping] = useState(false);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const handleInputChange = () => {
    inputRef.current.value.length === 0 ? setTyping(false) : setTyping(true);
  };

  const addMessage = (msg) => {
    const newMessages = [...messages, msg];
    setMessages(newMessages);
  };

  const handleInputSubmit = () => {
    if (inputRef.current.value.length > 0) {
      addMessage({
        msg: inputRef.current.value,
        time: getTime(),
        sent: true,
      });
      inputRef.current.value = "";
      inputRef.current.focus();
      setTyping(false);
    }
  };
  const handleEmojiClick = () => {
    inputRef.current.value += "🔥";
    inputRef.current.focus();
  };

  const handleImageUpload = () => {};

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const listener = (e) => {
      if (e.code === "Enter") {
        handleInputSubmit();
      }
    };
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  });

  return (
    <div>
      {/* chatdetails main container  */}
      <div className="flex flex-col h-screen">
        {/* conntact nav  */}
        <div className="flex justify-between bg-gn-50 h-[60px] p-3">
          {/* contact info  */}
          <div className="flex items-center">
            {/* profile picture  */}
            <img
              src={cs1}
              alt="Profile_picture"
              className="rounded-full w-[45px] h-[45px]mr-5"
            />

            {/* info  */}
            <div className="flex flex-col mt-3">
              {/* contact  */}
              <h6 className="text-white font-medium">Coding Spot</h6>

              {/* status  */}
              <p className="text-[#8796a1] text-xs">Online</p>
            </div>
          </div>

          {/* buttons  */}
          <div className="flex justify-between items-center w-[85px]">
            <RoundedBtn icon={<MdSearch />} />
            <RoundedBtn icon={<HiDotsVertical />} />
          </div>
        </div>

        {/* message section  */}
        <div
          className="bg-gn-50 bg-[url('assets/images/bg.webp')] bg-contain overflow-scroll h-100"
          style={{ padding: "12px 7%" }}
        >
          {messages.map((msg) => (
            <Message
              msg={msg.msg}
              time={msg.time}
              isLink={msg.isLink}
              img={msg.img}
              sent={msg.sent}
            />
          ))}
          <div ref={bottomRef} />
        </div>

        {/* bottom section  */}
        <div className="flex items-center bg-[#202d33] w-100 h-[70px] p-2">
          {/* emoji btn  */}
          <RoundedBtn icon={<BiHappy />} onClick={handleEmojiClick} />
          {/* upload btn  */}
          <span className="mr-2">
            <RoundedBtn
              icon={<AiOutlinePaperClip />}
              onClick={handleImageUpload}
            />
          </span>
          {/* input bar  */}
          <input
            type="text"
            placeholder="Type a message"
            className="bg-[#2c3943] rounded-lg outline-none text-sm text-neutral-200 w-100 h-100 px-3 placeholder:text-sm placeholder:text-[#8796a1]"
            ref={inputRef}
            onChange={handleInputChange}
          />
          {/* mic/send btn  */}
          <span className="ml-2">
            {typing ? (
              <RoundedBtn icon={<MdSend />} onClick={handleInputSubmit} />
            ) : (
              <RoundedBtn icon={<BsFillMicFill />} />
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatDetail;
