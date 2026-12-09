import { useState } from "react";
import { CollapsibleForm } from "./CollapsibleForm";

export function ExperienceInfo() {
    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [responsibilities, setResponsibilities] = useState("");
    const [from, setFrom] = useState("");
    const [till, setTill] = useState("");

    return (
        <CollapsibleForm
            title="Experience"
        >
            <label>
                Company name:
                <input 
                type="text"
                value={company}
                onChange={evt => setCompany(evt.target.value)}
                />
            </label>
            <label>
                Position:
                <input 
                type="text"
                value={position}
                onChange={evt => setPosition(evt.target.value)}
                />
            </label>
            <label>
                Responsibilities:
                <textarea 
                value={responsibilities}
                onChange={evt => setResponsibilities(evt.target.value)}
                />
            </label>
            <label>
                From:
                <input 
                type="text"
                value={from}
                onChange={evt => setFrom(evt.target.value)}
                />
            </label>
            <label>
                Till:
                <input 
                type="text"
                value={till}
                onChange={evt => setTill(evt.target.value)}
                />
            </label>
        </CollapsibleForm>
    )
}