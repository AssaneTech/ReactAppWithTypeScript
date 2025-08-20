/*FROM THE ORIGINAL CODE
Code 02 :

import React, { Component } from 'react'; 
class Counter extends Component { 
state = {
 count: 0
 }; increment = () => {
 this.setState({ count: this.state.count + 1 }); 
}; 
render() { 
return 
( <div> 
<p>Count: {this.state.count}</p> 
<button onClick={this.increment}>Increment</button> 
</div> );
 }
 } 
export default Counter;


*/




/*TO THIS TYPESCRIPT CODE*/


import React, { Component } from 'react';

// Step 1: Define types for props and state
interface CounterProps {} // No props used here
interface CounterState {
  count: number; // State contains a single number
}

// Step 2: Type the class component with props and state
class Counter extends Component<CounterProps, CounterState> {
  // Step 3: Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // Step 4: Define the increment method with void return type
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // Step 5: Return JSX properly formatted
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
