import React from "react";


interface GreetingProps {
  name: string; // name must be a string
}

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
