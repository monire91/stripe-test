import type { Dispatch, SetStateAction } from "react";

interface TabButton {
  label: string;
}

interface TabsProps {
  activeButton: string;
  setActiveButton: Dispatch<SetStateAction<string>>;
}

const tabButtons: TabButton[] = [
  { label: 'Software Plans' },
  { label: 'Bookkeeping Services' },
  { label: 'Bookkeepers & Firms' },
];

const Tabs = ({ activeButton, setActiveButton }: TabsProps) => {
  return (
    <div className="mt-2 mb-8 p-4 border-2 w-fit border-green-400 rounded-2xl flex mx-auto justify-center *:font-bold">
      {tabButtons.map((button) => (
        <button
          key={button.label}
          className={`mr-2 px-4 py-2 rounded-lg ${activeButton === button.label ? 'bg-green-400 text-white' : ''}`}
          onClick={() => setActiveButton(button.label)}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;