// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import logo from "./assets/password.svg";

function App() {
  const generateOptions = [
    {
      "option-name": "Uppercase",
      checked: false,
    },
    {
      "option-name": "Lowercase",
      checked: false,
    },
    {
      "option-name": "Numbers",
      checked: false,
    },
    {
      "option-name": "Special Characters",
      checked: false,
    },
  ];

  return (
    <div className="flex h-screen w-full items-center justify-center bg-cyan-700 max-md:h-full max-md:p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white py-10 shadow-lg max-md:px-4">
        <div className="mx-auto flex max-w-md flex-col items-center">
          <img className="w-20" src={logo} alt="password-logo" />
          <h1 className="mt-4 text-2xl font-bold uppercase">
            Password Generator
          </h1>
          <p className="max-w-sm text-center">
            Create strong and secure passwords to keep your account safe online
          </p>

          <div className="mt-4 flex w-full items-center gap-3 max-md:mt-6 max-md:flex-col">
            <div className="relative w-full">
              <input
                type="text"
                className="w-full rounded-2xl py-2 pr-12 pl-3 outline"
              />
              <motion.button
                whileTap={{ rotate: 180 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[50%] right-0 h-full translate-y-[-50%] cursor-pointer rounded-2xl px-3"
              >
                <img className="w-5" src="/refresh.svg" alt="refresh-icon" />
              </motion.button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className="flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-cyan-700 px-3 py-2 text-white"
            >
              <img className="w-4" src="/copy.svg" alt="copy-icon" />
              <span>Copy</span>
            </motion.button>
          </div>
          <span className="self-start pl-2">Weak</span>

          <div className="mt-4 w-full self-start">
            <div className="w-full">
              <h3>Password Length: 8</h3>
              <input
                className="mt-2 w-full"
                type="range"
                name="password-length"
                id="password-length"
              />
            </div>
            <div className="mt-6">
              {generateOptions.map((option, index) => (
                <div
                  key={index}
                  className="ну что mt-4 flex items-center justify-between"
                >
                  <span className="text-sm">{option["option-name"]}</span>
                  <input
                    type="checkbox"
                    defaultChecked={option.checked}
                    name={option["option-name"]}
                    id={option["option-name"]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
