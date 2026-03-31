import { useState } from "react";
import people from "./data.js";

const App = () => {
  const [user, setUser] = useState(people);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAE8FF] ">
      <div className="bg-white w-90 px-5 py-6">
        <h1 className="mb-5 font-bold text-xl">
          {user.length} Birthdays Today
        </h1>
        <div>
          {user.map(({ id, name, age, image }) => (
            <div key={id} className={"flex gap-4 mb-4"}>
              <img
                src={image}
                className="size-12 rounded-full object-cover"
                alt=""
              />
              <div className="flex flex-col">
                <span className="font-semibold">{name}</span>
                <span className="text-slate-400 text-sm">{age} years</span>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="bg-[#D946EF] text-white text-sm w-full py-2"
            onClick={() => setUser([])}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
