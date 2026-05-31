import { useState } from "react";


function Dropdown({opts=[]}) {
    const [selected, setSelected] = useState('');

    return(
        <select value={selected} onChange={(e) => setSelected(e.target.value)} className="dropdown">
            <option value="">--Select an option--</option>
            {opts.map((opt, index) => <option key={index} value={opt}>{opt}</option>)}
        </select>
    )
    
}

export default Dropdown