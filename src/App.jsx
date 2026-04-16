import React from "react";

const App = () => {
  return (
    <div className="sm:h-screen lg:flex flex-wrap bg-black text-white">
      <form className="flex flex-col gap-4 p-10 lg:w-1/2">
        <h1 className="font-bold text-4xl mb-3">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-8 w-full py-2 border-2 h-18 rounded text-xl mt-9"
        />

        <textarea
          placeholder="Write Details........"
          name="Notes"
          id=""
          className="px-8 w-full py-2 h-35 border-2 rounded text-xl"
        ></textarea>
        <button className="bg-white text-black font-medium outline-none px-5 w-full py-2 rounded">
          Add Note
        </button>
      </form>
      <div className=" lg:w-1/2 border-l-2 h-full">
        <h1 className="text-4xl p-10 font-bold">Recent Notes</h1>
        <div className="rounded-2xl p-3 bg-gray-800 shrink-0 md:h-100 md:grid grid-cols-2 overflow-y-auto m-5" id="scrollbar-hide">
          <div className="rounded-2xl p-5">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/012/419/961/small_2x/blank-notebook-striped-paper-texture-variation-collection-set-free-png.png"
              alt="Mini-Notes"
              className="h-90 sm:h-80 w-98 sm:w-95"
            />
          </div>   
          <div className="rounded-2xl p-5">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/012/419/961/small_2x/blank-notebook-striped-paper-texture-variation-collection-set-free-png.png"
              alt="Mini-Notes"
              className="h-90 sm:h-80 w-98 sm:w-95"
            />
          </div>   
          <div className="rounded-2xl p-5">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/012/419/961/small_2x/blank-notebook-striped-paper-texture-variation-collection-set-free-png.png"
              alt="Mini-Notes"
              className="h-90 sm:h-80 w-98 sm:w-95"
            />
          </div>   
          <div className="rounded-2xl p-5">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/012/419/961/small_2x/blank-notebook-striped-paper-texture-variation-collection-set-free-png.png"
              alt="Mini-Notes"
              className="h-90 sm:h-80 w-98 sm:w-95"
            />
          </div>   
      
        </div>
      </div>
    </div>
  );
};

export default App;
