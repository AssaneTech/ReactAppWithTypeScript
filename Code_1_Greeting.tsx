/*FROM THE ORIGINAL CODE
Code 01 : 

import React from 'react'; 
const Greeting = ({ name }) => { 
return <div>Hello, {name}!</div>;
 };
 export default Greeting;
 */

 
 /*TO TYPESCRIPT CODE*/
import React from 'react';

// Step 1: Define the type for props using an interface
interface GreetingProps {
  name: string; // 'name' must be a string
}

// Step 2: Use React.FC to type the functional component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
