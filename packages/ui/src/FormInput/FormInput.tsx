import { useState, ChangeEvent, KeyboardEvent } from "react";
import classNames from "classnames";
import { FieldErrors, Control, Controller } from "react-hook-form";
import { Copy, Eye, EyeOff, Search } from "lucide-react";

import "../Input/input.css";
import { ConfirmButton } from "../Button";
import { FileUploader } from "../FileUploader";
import { useToast } from "../Toast";
import { handleCopy } from "../Util";
import { CustomAccept } from "../FileUploader/FileUploader";

type Options = {
  label: string;
  value: any;
  disabled?: boolean;
};

export interface FormInputProps {
  endIcon?: boolean;
  label?: string;
  description?: string;
  type?: string;
  name: string;
  comp?: string;
  placeholder?: string;
  customPlaceholder?: Options;
  register?: any;
  errors?: FieldErrors;
  control?: Control<any>;
  className?: string;
  labelClassName?: string;
  containerClass?: string;
  textClassName?: string;
  refCallback?: any;
  action?: any;
  rows?: number;
  disabled?: boolean;
  multi?: boolean;
  onChange?: (data: any) => void;
  options?: Options[];
  children?: React.ReactNode;
  required?: boolean; // 필수 여부 라벨 표시를 위한 파라미터 추가
  onKeyPress?: (
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  btnChild?: React.ReactNode;
  onConfirm?: () => void;
  accept?: CustomAccept;
}

const getNestedError = (errors: any, name: string) => {
  return name.split(".").reduce((obj, key) => obj?.[key], errors);
};

/* Password Input with addons */
export function PasswordInput({
  name,
  placeholder,
  refCallback,
  errors,
  control,
  register,
  className,
  disabled,
  ...otherProps
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const fieldError = getNestedError(errors, name);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input
            {...field}
            type={showPassword ? "text" : "password"}
            placeholder={placeholder}
            name={name}
            id={name}
            as="input"
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              field.onChange(e.target.value)
            }
            style={{
              paddingRight: "3rem",
            }}
            value={field.value ?? ""}
            className={className + " __custom-form-input"}
            {...(register ? register(name) : {})}
            autoComplete={name}
            disabled={disabled}
            {...otherProps}
          />
        )}
      />
      <button
        type="button"
        className={classNames(
          `__input-toggle-btn ${errors && errors[name] ? "__input-error" : ""}`,
          {
            "show-password": showPassword,
          },
        )}
        data-password={showPassword ? "true" : "false"}
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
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
  errors,
  control,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: FormInputProps) {
  if (type === "password" && endIcon) {
    return (
      <PasswordInput
        name={name}
        control={control}
        placeholder={placeholder}
        refCallback={refCallback}
        errors={errors!}
        register={register}
        disabled={disabled}
        className={className}
        {...otherProps}
      />
    );
  }
  if (type === "copy") {
    return (
      <CopyAbleInput
        name={name}
        control={control}
        placeholder={placeholder}
        refCallback={refCallback}
        errors={errors!}
        register={register}
        disabled={disabled}
        className={className}
        {...otherProps}
      />
    );
  }
  const fieldError = getNestedError(errors, name);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            name={name}
            as={comp}
            id={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              field.onChange(
                type === "number" ? Number(e.target.value) : e.target.value,
              )
            }
            {...(register ? register(name) : {})}
            value={field.value ?? ""}
            rows={rows}
            disabled={disabled}
            className={classNames(className, "__custom-form-input")}
            {...otherProps}
          />
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
    </div>
  );
}

export function CopyAbleInput({
  name,
  placeholder,
  refCallback,
  errors,
  control,
  register,
  className,
  disabled,
  ...otherProps
}: FormInputProps) {
  const toast = useToast();
  const fieldError = getNestedError(errors, name);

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
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <>
            <input
              {...field}
              type="text"
              placeholder={placeholder}
              name={name}
              id={name}
              as="input"
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                field.onChange(e.target.value)
              }
              style={{
                paddingRight: "3rem",
              }}
              value={field.value ?? ""}
              className={classNames(className, "__copy-form-input")}
              {...(register ? register(name) : {})}
              autoComplete={name}
              disabled={disabled}
              {...otherProps}
            />

            <button
              type="button"
              className={classNames(
                `__input-toggle-btn ${errors && errors[name] ? "__input-error" : ""}`,
              )}
              onClick={() => copy(field.value)}
            >
              <Copy size={18} />
            </button>
          </>
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
    </div>
  );
}

function TextAreaInput({
  type,
  name,
  placeholder,
  endIcon,
  register,
  errors,
  control,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: FormInputProps) {
  const fieldError = getNestedError(errors, name);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <textarea
            {...field}
            type={type}
            placeholder={placeholder}
            name={name}
            as={comp}
            id={name}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
              field.onChange(
                type === "number" ? Number(e.target.value) : e.target.value,
              )
            }
            {...(register ? register(name) : {})}
            value={field.value ?? ""}
            rows={rows}
            disabled={disabled}
            className={classNames(
              className,
              "__custom-form-input __custom-form-textarea",
            )}
            {...otherProps}
          />
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
    </div>
  );
}

// non-textual checkbox and radio controls
function CheckInput({
  type,
  label,
  name,
  placeholder,
  control,
  register,
  errors,
  comp,
  rows,
  className,
  refCallback,
  disabled,
  ...otherProps
}: Omit<FormInputProps, "accept">) {
  const fieldError = getNestedError(errors, name);
  return (
    <div
      className={classNames("__custom-form-switch", className, {
        "is-invalid": !!(errors && errors[name]),
        "is-disabled": disabled,
      })}
    >
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input
            {...field}
            type="checkbox"
            id={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              field.onChange(e.target.checked)
            }
            checked={field.value ?? false}
            disabled={disabled}
            className="__custom-form-switch-input"
            {...otherProps}
          />
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
    </div>
  );
}

function RadioInput({
  name,
  control,
  options = [],
  label,
  errors,
  disabled,
  className,
  containerClass,
  labelClassName,
  required,
  description,
  ...otherProps
}: Omit<FormInputProps, "accept">) {
  const fieldError = getNestedError(errors, name);
  return (
    <div
      className={classNames("__custom-form-switch", className, {
        "is-invalid": !!(errors && errors[name]),
        "is-disabled": disabled,
      })}
    >
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div className="__custom-form-radio-group">
            {options.map((option) => {
              const id = `${name}-${option.value}`;
              return (
                <div
                  key={option.value}
                  className={classNames("__custom-form-radio-item", {
                    "is-invalid": !!(errors && errors[name]),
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
                    name={field.name}
                    value={option.value}
                    checked={field.value === option.value}
                    onChange={() => field.onChange(option.value)}
                    onBlur={field.onBlur}
                    disabled={disabled}
                    className={classNames(
                      "__custom-form-radio-input",
                      className,
                    )}
                    {...otherProps}
                  />
                </div>
              );
            })}
          </div>
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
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
  errors,
  control,
  comp,
  className,
  refCallback,
  disabled,
  options,
  onChange,
  onConfirm,
  btnChild,
  ...otherProps
}: FormInputProps) {
  const fieldError = getNestedError(errors, name);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div style={{ display: "flex", width: "100%" }}>
            <input
              {...field}
              type={type}
              placeholder={placeholder}
              name={name}
              as={comp}
              id={name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                field.onChange(
                  type === "number" ? Number(e.target.value) : e.target.value,
                )
              }
              {...(register ? register(name) : {})}
              value={field.value ?? ""}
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
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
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
  errors,
  control,
  comp,
  className,
  refCallback,
  disabled,
  options,
  onChange,
  ...otherProps
}: FormInputProps) {
  const fieldError = getNestedError(errors, name);
  const pOptions: Options[] = [
    ...(customPlaceholder ? [{ ...customPlaceholder }] : []),
    ...options.filter((option) => option !== undefined),
  ];
  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <select
            {...field}
            type={type}
            label={label}
            disabled={disabled}
            className={classNames(className, "__custom-form-input")}
            value={field.value}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value;
              const parseValue = /^\d+$/.test(value) ? Number(value) : value;

              field.onChange(parseValue);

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
        )}
      />
      {fieldError && fieldError?.message && (
        <span className="__custom-form-feedback-invalid">
          {fieldError?.message?.toString()}
        </span>
      )}
    </div>
  );
}

function FileInput({
  type,
  label,
  name,
  control,
  errors,
  register,
  disabled,
  ...otherProps
}: FormInputProps) {
  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <FileUploader
            onFileUpload={(data) => {
              field.onChange(data);
            }}
          />
        )}
      />
    </div>
  );
}

export function FormInput({
  label,
  description,
  type,
  name,
  placeholder,
  customPlaceholder,
  endIcon,
  register,
  errors,
  control,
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
}: FormInputProps) {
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
          errors={errors}
          control={control}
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
          control={control}
          errors={errors}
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
          errors={errors}
          control={control}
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
        <RadioInput
          type={type}
          label={label}
          name={name}
          control={control}
          placeholder={placeholder}
          refCallback={refCallback}
          errors={errors}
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
        <CheckInput
          type={type}
          label={label}
          name={name}
          control={control}
          placeholder={placeholder}
          refCallback={refCallback}
          errors={errors}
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
          errors={errors}
          control={control}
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
        errors={errors}
        control={control}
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
