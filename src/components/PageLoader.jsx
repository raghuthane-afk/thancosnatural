import { useEffect, useState } from "react";
const Logo = import.meta.env.VITE_LOGO;

const PageLoader = () => {
  const [progress, setProgress] = useState(0);

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     setProgress((prev) => {
  //       if (prev >= 100) {
  //         clearInterval(timer);
  //         return 100;
  //       }
  //       return prev + 1;
  //     });
  //   }, 10); // Adjust speed here
  //   return () => clearInterval(timer);
  // }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white"> 
        <img
          src={Logo}
          alt="Thanco's Story Banner"
          className="w-20  object-contain mb-4"
        />
      {/* <p className="text-xl font-medium">Loading... {progress}%</p> */}
    </div>
  );
};

export default PageLoader;
