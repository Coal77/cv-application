import { useState } from "react";
import { CollapsibleForm } from "./CollapsibleForm";

export function PersonalInfo() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    const summary = (
        <div className="personal-summary">
            <h3>{name || "No name provided"}</h3>
            {phone && <p>{phone}</p>}
            {email && <p>{email}</p>}
        </div>
    );

    return (
        <CollapsibleForm
            title="Personal Info"
            summary={summary}
        >
            <label>
                Name:
                <input 
                    type="text"
                    value={name}
                    onChange={(evt) => setName(evt.target.value)}
                />
            </label>
            <label>
                Phone:
                <input 
                    type="tel"
                    value={phone}
                    onChange={(evt) => setPhone(evt.target.value)}
                />
            </label>
            <label>
                Email:
                <input 
                    type="email"
                    value={email}
                    onChange={(evt) => setEmail(evt.target.value)}
                />
            </label>
        </CollapsibleForm>
    )
}