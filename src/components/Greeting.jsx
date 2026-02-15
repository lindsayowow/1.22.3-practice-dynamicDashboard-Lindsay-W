// 1. Dynamic Greeting: 
// ○ Create a variable with a user’s name and initialize it  
// ○ Render a dynamic greeting for the user inside an <h1> element. 

import React from 'react';
const Greeting = ({ name }) => {
    return <h1 className="greeting">Hola, {name}!</h1>;
};
export default Greeting;