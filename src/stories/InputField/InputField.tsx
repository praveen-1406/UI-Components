import '../../index.css';

interface InputFieldProps {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    disabled?: boolean;
    invalid?: boolean;
    variant?: 'filled' | 'outlined' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const InputField = ({
    value = "",
    onChange,
    label = "",
    helperText,
    disabled = false,
    variant = "outlined",
    size = "md",
    errorMessage,
    invalid = false,
    placeholder = "",
}: InputFieldProps) => {

    let sizeClass = ""
    if (size === "sm") sizeClass = "px-3 py-2 text-sm"
    else if (size === "md") sizeClass = "px-3 py-2 text-base"
    else if (size === "lg") sizeClass = "px-3 py-2 text-lg"

    let varientClass = ""
    if (variant === "filled")
        varientClass = "bg-gray-100 border border-gray-300 focus:border-blue-500"
    else if (variant === "outlined")
        varientClass = "bg-white border border-gray-300 focus:border-blue-300"
    else if (variant === "ghost")
        varientClass = "bg-transparent border-b border-gray-300 focus:border-blue-500"

    const disabledClass = disabled ? "cursor-not-allowed opacity-50" : "";

    const invalidClass = invalid ? "border-red-500 focus:border-red-500" : "";

    return (
        <div className="h-screen w-full flex justify-center items-center flex-col space-y-1">
            {
                label &&
                <label htmlFor="inp" className="text-cyan-900 text-sm font-medium">
                    {label}
                </label>
            }

            <input
                id="inp"
                type="text"
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                aria-invalid={invalid}
                className={
                    `rounded-3xl px-6 transition-all focus:outline-none ${sizeClass} ${varientClass} ${disabledClass} ${invalidClass}`
                }
            />
            <div className="text-xs min-h-[1.25rem]">
                {invalid ? (
                    <span className="text-red-500">{errorMessage}</span>
                ) : (
                    <span className="text-gray-500">{helperText}</span>
                )}
            </div>
        </div>
    )
}

export default InputField
