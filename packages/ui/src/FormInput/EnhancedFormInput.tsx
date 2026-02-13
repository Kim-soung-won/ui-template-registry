// import { FormInput } from "@/shared/components/form";
// import { FormInputProps } from "@/shared/components/form/FormInput";
// import { useTranslation } from "react-i18next";

// interface EnhancedFormInputProps {
//   namespace?: string;
// }

// export function EnhancedFormInput(
//   props: FormInputProps & EnhancedFormInputProps,
// ) {
//   const { t } = useTranslation();
//   const {
//     btnChild,
//     namespace,
//     name,
//     control,
//     disabled,
//     type,
//     required,
//     placeholder,
//     options,
//     description,
//     ...rest
//   } = props;
//   return (
//     <FormInput
//       label={namespace ? t(`${namespace}.${name}`) : name}
//       description={
//         description
//           ? description
//           : namespace
//             ? t(`${namespace}._description.${name}`, { defaultValue: null })
//             : null
//       }
//       name={name}
//       placeholder={placeholder}
//       options={options}
//       control={control}
//       disabled={disabled}
//       type={type}
//       rows={type === "textarea" ? 4 : undefined}
//       required={required}
//       btnChild={btnChild}
//       {...rest}
//     />
//   );
// }
