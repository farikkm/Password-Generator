// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import logo from "./assets/password.svg";
import { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [safePassword, setSafePassword] = useState(true);
  const [passwordLength, setPasswordLength] = useState(8);
  const [generationOptions, setGenerationOptions] = useState([
    {
      "option-name": "Uppercase",
      letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      checked: true,
    },
    {
      "option-name": "Lowercase",
      letters: "abcdefghijklmnopqrstuvwxyz",
      checked: true,
    },
    {
      "option-name": "Numbers",
      letters: "0123456789",
      checked: true,
    },
    {
      "option-name": "Special Characters",
      letters: "!@#$%^&*()_+[]{}|;:,.<>?",
      checked: true,
    },
  ]);

  const passwordInput = useRef(null);

  const changeOptionState = (optionName, newValue) => {
    setGenerationOptions((prev) => {
      return prev.map((option) => {
        return option["option-name"] === optionName
          ? { ...option, checked: newValue }
          : option;
      });
    });
  };

  const generateRandom = useCallback((max) => {
    return Math.floor(Math.random() * max);
  });

  const checkSafePassword = (optionsLength, passwordLength) => {
    if (passwordLength >= 8 && optionsLength > 1) return true;
    if (passwordLength >= 6 && optionsLength > 2) return true

    return false;
  }

  const createString = (options) => {
    let str = "";
    
    for (const option of options) {
      str += option.letters
    }

    return str;
  };

  const generatePassword = useCallback(() => {
    let byAllowedOptions = generationOptions.filter((opt) => opt.checked);
    
    if (!byAllowedOptions.length) {
      setPassword("admin007");
      setSafePassword(false);
      return;
    }
    
    let pass = "";
    let str = createString(byAllowedOptions);

    for (let i = 0; i < passwordLength; i++) {
      let max = str.length
      let randomIdx = generateRandom(max)

      pass += str[randomIdx]
    }

    const isSafePassword = checkSafePassword(byAllowedOptions.length, passwordLength)
    console.log(isSafePassword);
    

    setPassword(pass);
    setSafePassword(isSafePassword)
  }, [generationOptions, passwordLength]);

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordInput.current?.select();
  }

  useEffect(() => {
    generatePassword()
  }, [generationOptions, passwordLength])

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-cyan-700 max-md:p-4">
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
                value={password}
                readOnly
                className="w-full rounded-2xl py-2 pr-12 pl-3 outline"
                id="password"
                ref={passwordInput}
              />
              <motion.button
                onClick={generatePassword}
                whileTap={{ rotate: 180 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[50%] right-0 h-full translate-y-[-50%] cursor-pointer rounded-2xl px-3"
              >
                <img className="w-5" src="/refresh.svg" alt="refresh-icon" />
              </motion.button>
            </div>
            <motion.button
              onClick={copyPasswordToClipboard}
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.02 }}
              className="flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-cyan-700 px-3 py-2 text-white"
            >
              <img className="w-4" src="/copy.svg" alt="copy-icon" />
              <span>Copy</span>
            </motion.button>
          </div>
          <span className={`self-start pl-2 font-bold ${safePassword ? "text-green-700" : "text-red-500"}`}>{safePassword ? "Strong" : "Weak"}</span>

          <div className="mt-4 w-full self-start">
            <div className="w-full">
              <h3>Password Length: {passwordLength}</h3>
              <input
                className="mt-2 w-full accent-cyan-700"
                type="range"
                min="4"
                max="32"
                value={passwordLength}
                onChange={(e) => setPasswordLength(e.target.valueAsNumber)}
                name="password-length"
                id="password-length"
              />
            </div>
            <div className="mt-6">
              {generationOptions.map((option, index) => (
                <div
                  key={index}
                  className="mt-4 flex items-center justify-between"
                >
                  <span className="text-sm">{option["option-name"]}</span>
                  <input
                    type="checkbox"
                    checked={option.checked}
                    onChange={() =>
                      changeOptionState(option["option-name"], !option.checked)
                    }
                    name={option["option-name"]}
                    id={option["option-name"]}
                    className="accent-cyan-700"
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
