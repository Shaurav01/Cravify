import React from 'react';

const Header = () => {
  const handleDownload = () => {
   
    const link = document.createElement('a');
    link.href = 'http://localhost:4000/api/download-zip'; 
    link.setAttribute('download', 'Cravify.zip');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-[34vw] my-[30px] mx-auto bg-[url('/header_img.png')] bg-no-repeat bg-contain relative">
      <div className="absolute flex flex-col items-start gap-[1.5vw] max-w-[50%] bottom-[10%] left-[6vw] animate-[fadeIn_3s] max-[1050px]:max-w-[45%] max-[750px]:max-w-[65%]">
        <h2 className="font-medium text-white [text-shadow:1px_2px_2px_black] text-[max(4.5vw,22px)]">Order your favorite food here</h2>
        <p className="text-white [text-shadow:1px_2px_2px_black] text-[1vw] max-[750px]:hidden">
          Choose from a diverse menu featuring a delectable array of dishes crafted with
          the finest ingredients and satisfy your cravings and elevate your dining experience,
          one delicious meal at a time.
        </p>
        <div className="flex gap-[1vw] flex-wrap">
          <a href="#explore-menu">
            <button className="border-none text-[#747474] font-medium py-[1vw] px-[2.3vw] bg-white text-[max(1vw,13px)] rounded-[50px] cursor-pointer whitespace-nowrap max-[750px]:py-[2vw] max-[750px]:px-[4vw]">View Menu</button>
          </a>
          <button className="border-none text-[#747474] font-medium py-[1vw] px-[2.3vw] bg-[#f5f5f5] text-[max(1vw,13px)] rounded-[50px] cursor-pointer whitespace-nowrap transition-colors duration-300 hover:bg-[#e0e0e0] max-[750px]:py-[2vw] max-[750px]:px-[4vw]" onClick={handleDownload}>
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
