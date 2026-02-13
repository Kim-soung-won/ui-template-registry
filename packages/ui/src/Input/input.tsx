import { useState, ChangeEvent, KeyboardEvent } from "react";
import classNames from "classnames";
import { Copy, Eye, EyeOff, Search } from "lucide-react";

import "./input.css";
import { ConfirmButton } from "../Button";
import { FileUploader } from "../FileUploader";
import { useToast } from "../Toast";
import { handleCopy } from "../Util/handleUtil";
import { CustomAccept } from "../FileUploader/FileUploader";

type Options = {
  label: string;
  value: any;
  disabled?: boolean;
};

export interface InputProps {
  endIcon?: boolean;
  label?: string;
  description?: string;
  type?: string;
  name: string;
  comp?: string;
  placeholder?: string;
  customPlaceholder?: Options;
  accept?: CustomAccept;
  register?: any;
  className?: string;
  labelClassName?: string;
  containerClass?: string;
  textClassName?: string;
  refCallback?: any;
  action?: any;
  rows?: number;
  disabled?: boolean;
  multi?: boolean;
  value?: any;
  onChange?: (data: any) => void;
  options?: Options[];
  children?: React.ReactNode;
  required?: boolean; // 필수 여부 라벨 표시를 위한 파라미터 추가
  onKeyPress?: (
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  btnChild?: React.ReactNode;
  onConfirm?: () => void;
}

/* Password Input with addons */
function PasswordInput({
  name,
  placeholder,
  refCallback,
  register,
  className,
  disabled,
  onChange,
  value,
  ...otherProps
}: InputProps) {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        name={name}
        id={name}
        as="input"
        onChange={onChange}
        style={{
          paddingRight: "3rem",
        }}
        value={value ?? ""}
        className={className + " __custom-form-input"}
        {...(register ? register(name) : {})}
        autoComplete={name}
        disabled={disabled}
        {...otherProps}
      />
      <button
        type="button"
        className={classNames("__input-toggle-btn", {
          "show-password": showPassword,
        })}
        data-password={showPassword ? "true" : "false"}
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

function CopyAbleInput({
  name,
  placeholder,
  refCallback,
  register,
  className,
  onChange,
  value,
  disabled,
  ...otherProps
}: InputProps) {
  const toast = useToast();

  const copy = async (value: string) => {
    try {
      const successful = handleCopy(value);

      if (successful) {
        toast.success("내용이 클립보드에 복사되었습니다.");
      } else {
        throw new Error("Copy command failed");
      }
    } catch (err) {
      console.error("Fallback 복사 실패:", err);
      toast.error("클립보드 복사에 실패했습니다.");
    }
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <input
        type="text"
        placeholder={placeholder}
        name={name}
        id={name}
        as="input"
        onChange={onChange}
        style={{
          paddingRight: "3rem",
        }}
        value={value ?? ""}
        className={classNames(className, "__copy-form-input")}
        {...(register ? register(name) : {})}
        autoComplete={name}
        disabled={disabled}
        {...otherProps}
      />

      <button
        type="button"
        className={classNames(`__input-toggle-btn`)}
        onClick={() => copy(value)}
      >
        <Copy size={18} />
      </button>
    </div>
  );
}

// textual form-controls—like inputs, passwords, textareas etc.
function TextualInput({
  type,
  name,
  placeholder,
  endIcon,
  register,
  onChange,
  value,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: InputProps) {
  if (type === "password" && endIcon) {
    return (
      <PasswordInput
        name={name}
        placeholder={placeholder}
        refCallback={refCallback}
        onChange={onChange}
        value={value}
        register={register}
        className={className}
        disabled={disabled}
        {...otherProps}
      />
    );
  }
  if (type === "copy") {
    return (
      <CopyAbleInput
        name={name}
        placeholder={placeholder}
        refCallback={refCallback}
        onChange={onChange}
        value={value}
        register={register}
        className={className}
        disabled={disabled}
        {...otherProps}
      />
    );
  }

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        as={comp}
        id={name}
        onChange={onChange}
        {...(register ? register(name) : {})}
        value={value ?? ""}
        rows={rows}
        disabled={disabled}
        className={classNames(className, "__custom-form-input")}
        {...otherProps}
      />
    </div>
  );
}

function TextAreaInput({
  type,
  name,
  placeholder,
  endIcon,
  register,
  onChange,
  value,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: InputProps) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <textarea
        type={type}
        placeholder={placeholder}
        name={name}
        as={comp}
        id={name}
        onChange={onChange}
        {...(register ? register(name) : {})}
        value={value}
        rows={rows}
        disabled={disabled}
        className={classNames(
          className,
          "__custom-form-input __custom-form-textarea",
        )}
        {...otherProps}
      />
    </div>
  );
}

function RadioInput({
  name,
  onChange,
  options = [],
  value,
  label,
  disabled,
  className,
  containerClass,
  labelClassName,
  required,
  description,
  ...otherProps
}: Omit<InputProps, "accept">) {
  return (
    <div
      className={classNames("__custom-form-switch", className, {
        "is-disabled": disabled,
      })}
    >
      <div className="__custom-form-radio-group">
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          return (
            <div
              key={option.value}
              className={classNames("__custom-form-radio-item", {
                "is-disabled": disabled,
              })}
            >
              <label
                htmlFor={id}
                className="__custom-form-radio-label"
                style={{ cursor: disabled ? "not-allowed" : "pointer" }}
              >
                {option.label}
              </label>
              <input
                type="radio"
                id={id}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
                disabled={disabled}
                className={classNames("__custom-form-radio-input", className)}
                {...otherProps}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// non-textual checkbox and radio controls
function CheckInput({
  type,
  label,
  name,
  placeholder,
  onChange,
  value,
  register,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: Omit<InputProps, "accept">) {
  return (
    <div
      className={classNames("__custom-form-switch", className, {
        "is-disabled": disabled,
      })}
    >
      <input
        type="checkbox"
        id={name}
        onChange={onChange}
        checked={value ?? false}
        disabled={disabled}
        className="__custom-form-switch-input"
        {...otherProps}
      />
    </div>
  );
}

function ConfirmInput({
  type,
  label,
  name,
  placeholder,
  customPlaceholder,
  register,
  value,
  comp,
  className,
  refCallback,
  disabled,
  options,
  onChange,
  onConfirm,
  btnChild,
  ...otherProps
}: InputProps) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div style={{ display: "flex", width: "100%" }}>
        <input
          type={type}
          placeholder={placeholder}
          name={name}
          as={comp}
          id={name}
          onChange={onChange}
          {...(register ? register(name) : {})}
          value={value ?? ""}
          disabled={disabled}
          className={classNames(className, " __custom-form-input")}
          {...otherProps}
        />
        <ConfirmButton
          onClick={(e) => {
            e.preventDefault();
            onConfirm();
          }}
          style={{ marginLeft: "0.5rem" }}
        >
          {btnChild ? (
            btnChild
          ) : (
            <>
              <Search size={18} />
              조회
            </>
          )}
        </ConfirmButton>
      </div>
    </div>
  );
}

// handle select controls
function SelectInput({
  type,
  label,
  name,
  placeholder,
  customPlaceholder,
  register,
  comp,
  value,
  className,
  refCallback,
  disabled,
  options,
  onChange,
  ...otherProps
}: InputProps) {
  const pOptions: Options[] = [
    ...(customPlaceholder ? [{ ...customPlaceholder }] : []),
    ...options.filter((option) => option !== undefined),
  ];
  return (
    <div>
      <select
        type={type}
        label={label}
        disabled={disabled}
        className={classNames(className, "__custom-form-input")}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          if (onChange) {
            onChange(e);
          }
        }}
        {...(register ? register(name) : {})}
        {...otherProps}
      >
        {pOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            className="py-2"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function FileInput({
  type,
  label,
  name,
  register,
  onChange,
  disabled,
  ...otherProps
}: InputProps) {
  return (
    <div>
      <FileUploader
        onFileUpload={(data) => {
          onChange(data);
        }}
      />
    </div>
  );
}

export function Input({
  label,
  description,
  type,
  name,
  placeholder,
  customPlaceholder,
  endIcon,
  register,
  onChange,
  value,
  className,
  labelClassName,
  containerClass,
  refCallback,
  children,
  rows,
  disabled,
  required,
  btnChild,
  ...otherProps
}: InputProps) {
  const comp =
    type === "textarea" ? "textarea" : type === "select" ? "select" : "input";
  const hasEndIcon = endIcon !== undefined ? endIcon : true;

  if (type === "hidden") {
    return (
      <input
        type={type}
        name={name}
        {...(register ? register(name) : {})}
        {...otherProps}
      />
    );
  }

  if (type === "textarea") {
    return (
      <div className={classNames("__custom-form-group", containerClass)}>
        {label && (
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label
              htmlFor={name}
              className={classNames("__custom-form-label", labelClassName)}
            >
              {label} {required && <span className="text-danger">*</span>}
            </label>
            {description && (
              <span className="__custom-form-description">{description}</span>
            )}
          </div>
        )}
        <TextAreaInput
          type={type}
          name={name}
          placeholder={placeholder}
          endIcon={hasEndIcon}
          refCallback={refCallback}
          onChange={onChange}
          value={value}
          register={register}
          comp={comp}
          className={className}
          rows={rows}
          disabled={disabled}
          {...otherProps}
        />
      </div>
    );
  }

  if (type === "file") {
    return (
      <div className={classNames("__custom-form-group", containerClass)}>
        <FileInput
          type={type}
          label={label}
          name={name}
          onChange={onChange}
          value={value}
          register={register}
          disabled={disabled}
          {...otherProps}
        />
      </div>
    );
  }

  if (type === "select") {
    return (
      <div className={classNames("__custom-form-group", containerClass)}>
        {label && (
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label
              htmlFor={name}
              className={classNames("__custom-form-label", labelClassName)}
            >
              {label} {required && <span className="text-danger">*</span>}
            </label>
            {description && (
              <span className="__custom-form-description">{description}</span>
            )}
          </div>
        )}
        <SelectInput
          name={name}
          type={type}
          placeholder={placeholder}
          customPlaceholder={customPlaceholder}
          refCallback={refCallback}
          onChange={onChange}
          value={value}
          register={register}
          comp={comp}
          className={className}
          disabled={disabled}
          {...otherProps}
        >
          {children}
        </SelectInput>
      </div>
    );
  }
  if (type === "radio") {
    return (
      <div className={classNames(containerClass)}>
        {label && (
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label
              htmlFor={name}
              className={classNames("__custom-form-label", labelClassName)}
            >
              {label} {required && <span className="text-danger">*</span>}
            </label>
            {description && (
              <span className="__custom-form-description">{description}</span>
            )}
          </div>
        )}
        <RadioInput
          type={type}
          label={label}
          name={name}
          placeholder={placeholder}
          refCallback={refCallback}
          onChange={onChange}
          value={value}
          register={register}
          comp={comp}
          className={className}
          rows={rows}
          disabled={disabled}
          {...otherProps}
        />
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <div className={classNames(containerClass)}>
        {label && (
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label
              htmlFor={name}
              className={classNames("__custom-form-label", labelClassName)}
            >
              {label} {required && <span className="text-danger">*</span>}
            </label>
            {description && (
              <span className="__custom-form-description">{description}</span>
            )}
          </div>
        )}
        <CheckInput
          type={type}
          label={label}
          name={name}
          placeholder={placeholder}
          refCallback={refCallback}
          onChange={onChange}
          value={value}
          register={register}
          comp={comp}
          className={className}
          rows={rows}
          disabled={disabled}
          {...otherProps}
        />
      </div>
    );
  }

  if (type === "confirm") {
    return (
      <div className={classNames("__custom-form-group", containerClass)}>
        {label && (
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label
              htmlFor={name}
              className={classNames("__custom-form-label", labelClassName)}
            >
              {label} {required && <span className="text-danger">*</span>}
            </label>
            {description && (
              <span className="__custom-form-description">{description}</span>
            )}
          </div>
        )}
        <ConfirmInput
          type={type}
          name={name}
          placeholder={placeholder}
          refCallback={refCallback}
          onChange={onChange}
          value={value}
          register={register}
          comp={comp}
          className={className}
          rows={rows}
          disabled={disabled}
          btnChild={btnChild}
          {...otherProps}
        />
      </div>
    );
  }

  return (
    <div className={classNames("__custom-form-group", containerClass)}>
      {label && (
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <label
            htmlFor={name}
            className={classNames("__custom-form-label", labelClassName)}
          >
            {label} {required && <span className="text-danger">*</span>}
          </label>
          {description && (
            <span className="__custom-form-description">{description}</span>
          )}
        </div>
      )}
      <TextualInput
        type={type}
        name={name}
        placeholder={placeholder}
        endIcon={hasEndIcon}
        refCallback={refCallback}
        onChange={onChange}
        value={value}
        register={register}
        comp={comp}
        className={className}
        rows={rows}
        disabled={disabled}
        {...otherProps}
      />
    </div>
  );
}
