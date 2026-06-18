import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { amazon_hot_new_releases, last_thirty_days_shirts } from "./data";
import { replaceKeywords } from "./utils/functions";

function App() {
  const [keywords, setKeywords] = useState("");
  const [errors, setErrors] = useState<string | null>(null);
  // console.log(keywords);
  const onSubmitHandler = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // console.log(errors);
    const searchKeywords = keywords.trim();
    // console.log(searchKeywords);
    if (!searchKeywords || searchKeywords == "") {
      setErrors("Search term is required!");
    } else {
      const link = replaceKeywords(searchKeywords);
      console.log(link);
      window.open(`${link}`, "_blank", "noopener,noreferrer");
    }
    // console.log(keywords);
  };
  return (
    <div className="mt-20 flex flex-col justify-center items-center">
      <h1 className="text-3xl font-semibold">Merch by Amazon Research</h1>
      <form
        className="w-255 my-10 flex justify-center items-baseline mx-auto gap-5"
        onSubmit={onSubmitHandler}
      >
        <div className="flex-1">
          <input
            type="text"
            name="keywords"
            placeholder="Enter keyword or search term"
            className={`w-full border ${errors ? `border-red-700` : `border-gray-300`} shadow-md 
          focus:border-emerald-500 focus:outline-none 
          focus:ring-1 focus:ring-emerald-500 
          rounded-md px-3 py-3 text-md`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setKeywords(e.target.value);
              setErrors(null);
            }}
            value={keywords}
          />
          {errors && (
            <span className="block text-red-700 text-sm">
              Search term is required!
            </span>
          )}
        </div>
        <button
          className={`cursor-pointer block bg-transparent border border-emerald-500 hover:bg-emerald-500 hover:text-white mx-auto rounded-lg text-emerald-500 px-5 py-3 duration-200 font-medium`}
        >
          Search
        </button>
      </form>
      <div className="flex gap-5">
        <a
          href={last_thirty_days_shirts}
          target="_blank"
          className={`cursor-pointer block bg-emerald-500 hover:bg-emerald-700 mx-auto rounded-lg text-white px-5 py-3 duration-200 font-medium`}
        >
          Last 30 Days Shirts
        </a>
        <a
          href={amazon_hot_new_releases}
          target="_blank"
          className={`cursor-pointer block bg-emerald-500 hover:bg-emerald-700 mx-auto rounded-lg text-white px-5 py-3 duration-200 font-medium`}
        >
          Amazon Hot New Releases
        </a>
      </div>
    </div>
  );
}

export default App;
