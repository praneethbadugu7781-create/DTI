export const Footer = () => {
  return (
    <div className="w-full bg-transparent text-gray-200 shadow-lg p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto gap-2">
        <p className="text-gray-400 text-sm">
          MIC College of Technology • AIML Branch
        </p>
        <div className="py-2 text-[14px] text-center text-gray-500">
          &copy; AI-Powered Freelancer Portfolio {new Date().getFullYear()}. All rights reserved.
        </div>
      </div>
    </div>
  );
};
