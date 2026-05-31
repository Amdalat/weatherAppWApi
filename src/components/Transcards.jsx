import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTemperatureHalf, faCloudSun, faWind, faDroplet } from '@fortawesome/free-solid-svg-icons'
import { faCloud } from '@fortawesome/free-regular-svg-icons'

function TransCards({head, subhead="", info=[], cardtype}) {
    return (
        <div className='tcard'>
            <h2 className='title'>{head}</h2>

            { subhead && <p className='subhead'>{subhead}</p> }

            <div className={`sbs ${cardtype === "ic" ? "sbsicon" : ""}`}>
                {cardtype === "stc" && (
                    info.map((item, index) => (
                        Object.keys(item).length !== 0 ?
                        <SmallerTransCards 
                            key={index}
                            head={item.head} 
                            subhead={item.subhead} 
                        /> : <SmallerTransCards key={index} iconn={<FontAwesomeIcon icon={faCloud} style={{ height:"60px", width:"60px", color:"white" }}/>}/>
                    ))
                )}

                {cardtype === "htc" && (
                    info.map((item, index) => (
                        <HalfTransCards 
                            key={index}
                            head={item.head} 
                            subhead={item.subhead} 
                        />
                    ))
                )}

                {cardtype === "ic" && (
                    info.map((item, index) => (
                        <IconCards 
                            key={index}
                            head={item.head} 
                            subhead={item.subhead} 
                            temp={item.temp}
                            wind={item.wind}
                            clouds={item.clouds}
                            rain={item.rain}
                        />
                    ))
                )}

                {cardtype === "rstc" && (
                    info.map((item, index) => (
                        <RSmallerTransCards key={index}
                     head={item.head} subhead={item.subhead} iconn={item.iconn} />
                    ))
                )}
            </div>
        </div>
    )
}

function SmallerTransCards({head, subhead, iconn}) {
    return (
        <section className={`stcard  ${iconn? "stcardi" : ""}`} >
            {iconn? <div>{iconn}</div> : <><h3>{head}</h3>
            <p>{subhead}</p></>}
        </section>
    )
}

function RSmallerTransCards({head, subhead, iconn}) {
    return (
        <section className='stcard rstcard'>
            <p>{getIcon(iconn)}{head}</p>
            <h3>{subhead}</h3>
        </section>
    )
}

function HalfTransCards({head, subhead}) {
    return (
        <section className='stcard htcard'>
            <p>{head}</p>
            <FontAwesomeIcon icon={faCloud} style={{ height:"50px", width:"50px", color:"white" }}/>
            <h3>{subhead}</h3>
        </section>
    )
}

function IconCards({head, subhead, temp, wind, clouds, rain}) {
    return (
        <section className='htcard icard'>
            <section className='stcard' style={{ textAlign:"left" }}>
                <h3>{head}</h3>
                <section className='sstcard'>
                    <FontAwesomeIcon icon={faCloud} style={{ height:"35px", width:"35px", color:"grey" }}/>
                    <p>Overhead Cloud</p>
                    {/* <p>{subhead}</p> */}
                </section>
            </section>

            <section className='sicard'>
                <section className='ssicard'>
                    <FontAwesomeIcon icon={faTemperatureHalf} style={{ height:"25px", width:"25px", color:"white" }}/>
                    <h4>{temp}</h4>
                </section>
                <section className='ssicard'>
                    <FontAwesomeIcon icon={faCloudSun} style={{ height:"25px", width:"25px", color:"white" }}/>
                    <h4>{clouds}</h4>
                </section>
            </section>
            
            <section className='sicard'>
                <section className='ssicard'>
                    <FontAwesomeIcon icon={faWind} style={{ height:"25px", width:"25px", color:"white" }}/>
                    <h4>{wind}</h4>
                </section>
                <section className='ssicard'>
                    <FontAwesomeIcon icon={faDroplet} style={{ height:"25px", width:"25px", color:"white" }}/>
                    <h4>{rain}</h4>
                </section>
            </section>
            
        </section>
    )
}

function getIcon(iconn) {
    switch(iconn.toLowerCase()) {
        case "t":
            return <FontAwesomeIcon icon={faTemperatureHalf} style={{ height: "28px", width: "28px", color: "white", marginRight:"10px" }} />;
        case "w":
            return <FontAwesomeIcon icon={faWind} style={{ height: "28px", width: "28px", color: "white", marginRight:"10px" }} />;
        case "c":
            return <FontAwesomeIcon icon={faCloudSun} style={{ height: "28px", width: "28px", color: "white", marginRight:"10px" }} />;
        case "h":
            return <FontAwesomeIcon icon={faDroplet} style={{ height: "28px", width: "28px", color: "white", marginRight:"10px" }} />;
        default:
            return null;
    }
}

export default TransCards