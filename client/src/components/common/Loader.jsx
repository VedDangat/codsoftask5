const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <div className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-brand-purple animate-spin" />
      <p className="mt-4 text-gray-500 font-medium">Loading...</p>
    </div>
  );
};

export default Loader;
