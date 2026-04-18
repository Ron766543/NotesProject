import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");

  const loaded = (e) => {
    e.preventDefault();

    if (!heading.trim() && !details.trim()) {
      alert("Note cannot be empty!");
      return;
    }

    const copyNotes = [...notes];

    copyNotes.push({ heading, details });
    setNotes(copyNotes);

    setDetails("");
    setHeading("");
  };

  const deletenote = (idx) => {
    const copyNotes = [...notes];
    copyNotes.splice(idx, 1);
    setNotes(copyNotes);
  };

  // notes loaded from localStorage 
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);


  return (
    <div className="sm:h-full lg:h-screen lg:flex flex-wrap bg-black text-white pb-3">
      <form className="flex flex-col gap-4 p-10 lg:w-1/2" onSubmit={loaded}>
        <h1 className="font-bold text-4xl mb-3">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-8 w-full py-2 border-2 h-18 rounded text-xl mt-9"
          value={heading}
          onChange={(e) => {
            setHeading(e.target.value);
          }}
        />

        <textarea
          placeholder="Write Details........"
          name="Notes"
          id=""
          className="px-8 w-full py-2 h-35 border-2 rounded text-xl"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>
        <button
          className="bg-white active:bg-gray-300 text-black font-medium outline-none px-5 w-full py-2 rounded"
          onClick={(e) => {}}
        >
          Add Note
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-l-2 h-full">
        <h1 className="text-4xl p-10 font-bold">Recent Notes</h1>
        <div
          className="rounded-2xl p-3 bg-gray-800 shrink-0 md:h-100 md:grid grid-cols-2 overflow-y-auto m-5"
          id="scrollbar-hide"
        >
          {notes.map((e, idx) => {
            return (
              <div
                key={idx}
                className="rounded-2xl p-15 flex justify-center relative"
                style={{
                  backgroundImage:
                    "url('https://static.vecteezy.com/system/resources/thumbnails/012/419/961/small_2x/blank-notebook-striped-paper-texture-variation-collection-set-free-png.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "360px",
                  width: "392px",
                  margin: "8px",
                }}
              >
                <button
                  className="font-bold absolute top-13 right-16 cursor-pointer active:scale-95 p-3 text-red-800"
                  onClick={() => {
                    deletenote(idx);
                  }}
                >
                  <X size={40} strokeWidth={2.0} />
                </button>
                <h1 className="text-black text-2xl px-5 absolute top-22 font-bold leading-tight">
                  {e.heading}
                </h1>

                <p className="text-gray-500 text-xl p-5 absolute top-30 font-medium w-64 h-55 leading-tight">
                  {e.details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
