import { useState } from "react";
import "../styles/CollapsibleForm.css";

export function CollapsibleForm({title, onSubmit, summary, children}) {
    const [isEditing, setisEditing] = useState(true);

    const handleSubmit = (evt) => {
        evt.preventDefault();
        if (onSubmit) {
            onSubmit(evt);
        }
        setisEditing(false);
    }

    return (
        <div className="form-section">
            {title && <h2>{title}</h2>}
            <hr />

            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    {children}
                    <button type="submit">Submit</button>
                </form>
            ) : (
                <div className="collapsed-section">
                    {summary}
                    <button type="button" onClick={() => setisEditing(true)}>
                        Edit
                    </button>
                </div>
            )}
        </div>
    )
}