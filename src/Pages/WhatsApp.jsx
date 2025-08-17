import React from "react";
import LeftMenu from "../Components/LeftMenu";
import ChatDetail from "../Components/ChatDetail";

const WhatsApp = () => {
  return (
    //   main cotainer
    <div className="w-screen h-screen overflow-hidden">
      <div className="flex justify-start whatsapp-bp:justify-center items-center bg-[#111a21] h-screen">
        {/* left menu  */}
        <div className="bg-[#111a21] min-w-[340px] max-w-[500px] w-100 h-100">
          <LeftMenu />
        </div>
        {/* chat detail  */}
        <div className="bg-[#222f35] min-w-[415px] max-w-[1120px] w-100 h-100">
          <ChatDetail />
        </div>
      </div>
    </div>
  );
};

export default WhatsApp;
