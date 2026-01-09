# Introduction to React 19

##What is React 19?

React 19 is one of the most popular and most used react frameworks.
It enables developers to create scalable, interactive and modern web applications with ease.

## Why Choose React????
-Component-based architecture
-High Performance
-Easy API intergration

React is a javascrit library for building user interfaces.
It is primarily a frontend library.

It can be extended for full-stack funtionalities using Next.js
It can be used to create mobile application interfaces using React Native.

*React is a great foundation to become a great frontend and backend developer as well as a mobile developer*

## Fundamentals of React
### Prerequisites
-Javascript(ES6+)
-HTML & CSS
-Node.js and npm

### JSX
A syntax extension that lets you write HTML directly in javascript code

  javascript <br>function Welcome () {
    return <h1>Hello react.</h1>
  }
  </br>

Makes your code readable and allows you to combine logic and UI.

### Styling in React
-Inline styles
-External css files
-CSS-in-IS libraries like styled components
-Utility frameworks like tailwind.

### Components
These are the building blocks of react.
They can be **functional** or **class-based**

Functional components are preferred in modern react applications.

example: 
  function Button () {
    return <button>Click Me</button>
  }

### Props
Props allow you to pass data froma parent component to a child component.
The props can be compared to arguments of a funtion.
 
example:
  function Greeting ({name}){
    return <h1>Hello, {name}</h1>
  }

Props are read only when they are passed to the child. This is to allow for predictabel data flow.

### Hooks
There are a variety of hooks that allow you to optimise your react application in a variety of ways.
They let you add state and lifecycle features to functional components.

#### useState
Manages local state.
Allowing you to both monitor the state and modify it in a react component.

#### useEffect
Handles side effects like api calls and subscriptions.


Let's look at the setup.