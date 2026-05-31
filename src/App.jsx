import Header from "./components/Header"
import TransCards from "./components/Transcards"
import Dropdown from "./components/Dropdown"

import useDateTime from "./components/DateTimeDisplay"

import { useEffect, useState } from "react"

function App() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    const fetchData = async () => {
      try {
        let rawdata = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,wind_speed_10m_max,shortwave_radiation_sum,rain_sum&hourly=rain,cloud_cover,wind_speed_80m,temperature_80m", {method: "GET"})

        const jsondata = await rawdata.json();

        // const constdata = jsondata;

        setData(jsondata);

        // console.log(jsondata.hourly.time[23+24]);
        
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData()
  }, [])

  console.log(data);
  console.log(data?.daily?.time[0]);

  const { formatted: ddmf } = useDateTime("ddm");
  const { formatted: ymdf } = useDateTime("ddmm");

  if (loading) return <h2>Loading weather data...</h2>;
  if (!data) return <h2>Failed to load weather data</h2>;

  const current = [
    {head:"BERLIN, DE", subhead: `Today, ${ddmf}`},
    {head:"BERLIN, DE", subhead: `Today, ${ddmf}`},
    {}
  ]

  const conditions = [
    {head:"Real Feel", subhead: `${data.hourly.temperature_80m[Number(ymdf.substring(11, 13))]} ${data.hourly_units.temperature_80m} `, iconn:"t"},
    {head:"Wind", subhead: `${data.hourly.wind_speed_80m[Number(ymdf.substring(11, 13))]} ${data.hourly_units.wind_speed_80m} `, iconn:"w"},
    {head:"Clouds", subhead: `${data.hourly.cloud_cover[Number(ymdf.substring(11, 13))]} ${data.hourly_units.cloud_cover} `, iconn:"c"},
    {head:"Rain", subhead: `${data.hourly.rain[Number(ymdf.substring(11, 13))]} ${data.hourly_units.rain} `, iconn:"h"},
  ]
  
  const today = [
    {head:"06:00", subhead: `${data.hourly.temperature_80m[6]} 'C`},
    {head:"09:00", subhead: `${data.hourly.temperature_80m[9]} 'C`},
    {head:"12:00", subhead: `${data.hourly.temperature_80m[12]} 'C`},
    {head:"15:00", subhead: `${data.hourly.temperature_80m[15]} 'C`},
    {head:"18:00", subhead: `${data.hourly.temperature_80m[18]} 'C`},
    {head:"21:00", subhead: `${data.hourly.temperature_80m[21]} 'C`},
  ]

  const weekly = [
    {head:`${data.hourly.time[6].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[6]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[6]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[6]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[6]} ${data.hourly_units.rain} `},
    {head:`${data.hourly.time[9].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[9]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[9]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[9]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[9]} ${data.hourly_units.rain} `},
    {head:`${data.hourly.time[12].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[12]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[12]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[12]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[12]} ${data.hourly_units.rain} `},
    {head:`${data.hourly.time[15].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[15]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[15]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[15]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[15]} ${data.hourly_units.rain} `},
    {head:`${data.hourly.time[18].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[18]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[18]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[18]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[18]} ${data.hourly_units.rain} `},
    {head:`${data.hourly.time[21].substring(11, 16)}`, temp: `${data.hourly.temperature_80m[21]} ${data.hourly_units.temperature_80m} `, wind: `${data.hourly.wind_speed_80m[21]} ${data.hourly_units.wind_speed_80m} `, clouds: `${data.hourly.cloud_cover[21]} ${data.hourly_units.cloud_cover} `, rain: `${data.hourly.rain[21]} ${data.hourly_units.rain} `},
  ]

  const options = ["a", "b", "c", "d", "e"]

  return (
    <div>
      <Header/>

      <Dropdown opts={options}/>

      <div className="bisect">
        <div style={{ display:"flex", flexDirection:"column", gap:"26px" }}>
          <TransCards head="CURRENT WEATHER" info={current} cardtype="stc"/>
          <TransCards head="AIR CONDITIONS" info={conditions} cardtype="rstc"/>
          <TransCards head="TODAY'S FORECAST" subhead="6 available forecasts" info={today} cardtype="htc"/>
        </div>

        <div>
          <TransCards head="WEEKLY FORECAST" info={weekly} cardtype="ic"/>
        </div>    
      </div>
      
    </div>
  )
}

export default App
