import { useState } from "react";
import { CollapsibleForm } from "./CollapsibleForm";

export function EducationInfo() {
    const [school, setSchool] = useState("");
    const [degree, setDegree] = useState("");
    const [date, setDate] = useState("");

    return (
        <CollapsibleForm
            title="Education Info"
            summary={<p>{school} — {degree}</p>}
        >
            <label>
                School Name:
                <input
                    type="text" 
                    value={school}
                    onChange={evt => setSchool(evt.target.value)}
                />
            </label>
            <label>
                Degree:
                <input
                    type="text" 
                    value={degree}
                    onChange={evt => setDegree(evt.target.value)}
                />
            </label>
            <label>
                Date graduated:
                <input
                    type="text" 
                    value={date}
                    onChange={evt => setDate(evt.target.value)}
                />
            </label>
        </CollapsibleForm>
    )
}