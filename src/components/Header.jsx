import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

import useDateTime from './DateTimeDisplay'

function Header() {
    const { formatted } = useDateTime();
    return (
        <nav>
            <h2 className='logo'>THE WEATHER <br/> <span>FORECASTING</span></h2>
            {/* <h3 style={{ color: "grey" }}><DateTimeDisplay format="words" /></h3> */}
            <h3 style={{ color: "grey" }}>{formatted} </h3>
            <button className='gitbtn'><FontAwesomeIcon icon={faGithub} /></button>
        </nav>
    )
}

export default Header