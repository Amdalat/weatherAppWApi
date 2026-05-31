import React, { useState, useEffect } from 'react';

// const DateTimeDisplay = (format) => {
//   const [currentDateTime, setCurrentDateTime] = useState(new Date());

//   useEffect(() => {
//     // Set up an interval to update the state every 1000ms (1 second)
//     const timer = setInterval(() => {
//       setCurrentDateTime(new Date());
//     }, 1000);

//     // Clean up the interval when the component unmounts to prevent memory leaks
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <>
//         {format === "words" ? <p>{currentDateTime.toUTCString()}</p> : <p>{currentDateTime.toISOString().replace('T', ' ').substring(0, 16)} GMT</p>}
//         {/* <p>{currentDateTime.toUTCString().substring(5, 11)}</p> */}
//         {/* <p>{currentDateTime.toISOString().replace('T', ' ').substring(0, 16)} GMT</p> */}
//     </>

//   );
// };


const useDateTime = (format = "iso") => {
    const [currentDateTime, setCurrentDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 100000);
        //remember to change back to a sec

        return () => clearInterval(timer);
    }, []);

    const getFormattedDateTime = () => {
        if (format === "ymd") {
            return currentDateTime.toISOString().substring(0, 10);
        }
        if (format === "ddm") {
            return currentDateTime.toUTCString().substring(5, 11);
        }
        if (format === "ddmm") {
            return currentDateTime.toISOString().substring(0, 16);
        }
        
        return currentDateTime.toISOString().replace('T', ' ').substring(0, 16) + " GMT";
    };

    return {
        dateTime: currentDateTime,
        formatted: getFormattedDateTime(),
        // You can also export raw methods if needed
        toUTCString: () => currentDateTime.toUTCString(),
        toLocaleString: () => currentDateTime.toLocaleString()
    };
};

// const DateTimeDisplay = (format) => {
//     const [currentDateTime, setCurrentDateTime] = useState(new Date());

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentDateTime(new Date());
//         }, 1000);

//         return () => clearInterval(timer);
//     }, []);

//     // const getFormattedDateTime = () => {
//     //     if (format === "words") {
//     //         return currentDateTime.toUTCString();
//     //     } else {
//     //         return currentDateTime.toISOString().replace('T', ' ').substring(0, 16) + " GMT";
//     //     }        
//     // };

//     return {
//         words: currentDateTime.toUTCString(),
//         full: currentDateTime.toISOString().replace('T', ' ').substring(0, 16) + " GMT",
//     };
// };


export default useDateTime;