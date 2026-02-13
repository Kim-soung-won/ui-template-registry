import { PlusIcon, X } from "lucide-react";
import "./ArrayFormInput.css";
import { useState } from "react";
import { ConfirmButton } from "../Button/StyleButton";

interface ArrayFormInputProps {
  label: string;
  setFormValue: (value: string[]) => void;
  list: Array<string>;
}

export function ArrayFormInput(props: ArrayFormInputProps) {
  const { label, setFormValue, list } = props;
  const [inputValue, setInputValue] = useState("");

  const addInstance = (value: string) => {
    const updatedList = [...list, value];
    setFormValue(updatedList);
  };
  const removeInstance = (value: string) => {
    const updatedList = list.filter((item) => item !== value);
    setFormValue(updatedList);
  };
  return (
    <div className="__array-input-container">
      <span className="__array-input-label">{label}</span>
      <div className="__array-input-add-section">
        <input
          className="__array-input-field"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <ConfirmButton
          disabled={inputValue.trim() === "" || list.includes(inputValue)}
          onClick={() => {
            setInputValue("");
            addInstance(inputValue);
          }}
        >
          <PlusIcon size={14} />
        </ConfirmButton>
      </div>
      <div className="__array-input-list-section">
        {list.map((item, index) => (
          <div
            className="__array-item"
            onClick={() => removeInstance(item)}
            key={index}
          >
            {item}
            <X size={14} />
          </div>
        ))}
      </div>
    </div>
  );
}
