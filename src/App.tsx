import React, { useEffect, useRef, useState } from "react";

const optsize = 5;

const App = () => {
  const [values, setValues] = useState<string[]>(Array(optsize).fill(""));
  const myref = useRef<Array<HTMLInputElement | null>>([]);
  const [isComplete, setComplete] = useState<boolean>(false);
  const [generate, setGenerate] = useState<string>("");
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [spinning, setSpinning] = useState<boolean>(false);

  useEffect(() => {
    myref.current[0]?.focus();
  }, []);

  const generateOtp = () => {
    // Prevent generating a new OTP while spinner is active or alert is visible
    if (spinning || showAlert) return;

    setSpinning(true);

    let temp = "";
    const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = 0; i < optsize; i++) {
      temp += String(arr[Math.floor(Math.random() * arr.length)]);
    }
    setGenerate(temp);
    setShowAlert(true);

    setTimeout(() => {
      setSpinning(false); // stop spinner after OTP generated
    }, 2000);

    // Keep alert visible for 5s
    setTimeout(() => {
      setShowAlert(false); // after this, user can generate OTP again
    }, 5000);
  };

  const comp = (newvalue: string[]) => {
    setComplete(newvalue.every((val) => val !== ""));
  };

  const handlechanges = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const newvalues = [...values];
    newvalues[idx] = e.target.value;
    setValues(newvalues);

    if (e.target.value !== "") {
      myref.current[idx + 1]?.focus();
    }

    comp(newvalues);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === "Backspace" && !values[idx] && idx > 0) {
      myref.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const enteredOtp = values.join("");

    if (enteredOtp === generate) {
      setComplete(true);
      setTimeout(() => {
        alert("Your OTP is verified ✅");
      }, 0);
    } else {
      alert("❌ Your OTP is not verified properly");
      setComplete(false);
    }
    setValues(Array(optsize).fill(""));
    setComplete(false);
    myref.current[0]?.focus();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-10 bg-amber-200">
      {showAlert && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center justify-between">
          <span className="font-semibold">📩 Your OTP is: {generate}</span>
          <button
            onClick={() => setShowAlert(false)}
            className="ml-4 bg-white text-green-600 px-3 py-1 rounded-lg font-bold hover:bg-gray-200"
          >
            X
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={generateOtp}
        disabled={spinning || showAlert} // disable while generating or alert visible
        className={`flex items-center justify-center gap-2 p-4 w-52 rounded-2xl 
          text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        {spinning ? (
          <>
            <svg
              className="animate-spin size-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
            Processing…
          </>
        ) : (
          "Generate OTP"
        )}
      </button>

      <form
        onSubmit={handleSubmit}
        className="w-full border-0 max-w-md bg-amber-50 rounded-2xl shadow-lg md:p-8 space-y-8 p-5 fill-white"
      >
        <header className="space-y-1">
          <h1 className="font-bold font-sans text-2xl">Verify OTP</h1>
          <p className="text-sm font-thin text-gray-500">
            Please enter the 5-digit OTP sent to your phone
          </p>
        </header>

        <div className="flex justify-evenly w-sm">
          {values.map((_, index) => (
            <input
              key={index}
              value={values[index]}
              ref={(el: HTMLInputElement | null) => (myref.current[index] = el)}
              onChange={(e) => handlechanges(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              name={`digit${index}`}
              inputMode="numeric"
              id={`input${index}`}
              aria-label={`digit ${index + 1}`}
              maxLength={1}
              placeholder=""
              autoComplete="one-time-code"
              className="border-2 w-16 h-16 md:w-16 md:h-20 text-center text-2xl md:text-3xl font-semibold rounded-2xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white tracking-[0.2em]"
            />
          ))}
        </div>

        <footer>
          <input
            type="submit"
            value="Verify OTP"
            disabled={!isComplete}
            className={`w-full p-5 rounded-xl outline-0 text-2xl font-semibold transition
              ${
                isComplete
                  ? "bg-sky-500 text-white hover:bg-sky-600 cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          />
        </footer>
      </form>
    </div>
  );
};

export default App;
