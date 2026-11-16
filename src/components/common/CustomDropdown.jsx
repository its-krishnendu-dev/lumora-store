import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const CustomDropdown = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className="relative w-full md:w-52">
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-full border border-gray-200 bg-white px-5 py-3 text-sm text-gray-800 shadow-sm transition hover:border-purple-400 focus:border-purple-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
      >
        <span>{selectedOption?.label}</span>

        <ChevronDown
          size={17}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-xl dark:border-neutral-700 dark:bg-neutral-900">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                value === option.value
                  ? "bg-purple-50 font-semibold text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800"
              }`}
            >
              {option.label}

              {value === option.value && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
