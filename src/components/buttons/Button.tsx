import type { ButtonProps } from "../../types/button";
import "./Button.css"

function Button({text, onClick}: ButtonProps) {
    return (
        <button onClick={onClick} className="btn-borderless">
        {text}
        </button>
    );
}

export default Button