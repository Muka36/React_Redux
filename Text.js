React and Redux Preparation :

React is Library or Framework :  React is a Js Library.
Library vs Framework : 
Real Life Example:
Library (like a hammer):

You decide when to use the hammer
You pick it up and hit the nail
YOU are in charge

Framework (like a factory assembly line):

The assembly line moves the car to you
You add your part when it reaches your station
THE ASSEMBLY LINE is in charge of when you work

React Library:
// like a onclick event is triggred a function call can happen , we can control the functions call in library like react.
Express Framework:
// The framework controls the flow and calls YOUR code
app.get('/users', function(req, res) {
    res.send('User list');  // Express calls this function when needed
});
// here the framework call the functions when someone visits the /users route.

React Import and Exports:

In React, components are the building blocks of any application. They allow developers to break down complex user interfaces into smaller, reusable pieces.

1. Default Export and Import

import React from "react";
const MyComponent = () => {
    return <h1>Hello from MyComponent!</h1>;
};
export default MyComponent;
Use Default Exports for Primary Components

2. Named Export and Import

export const MyComponent = () => {
    return <h1>Hello from MyComponent!</h1>;
};
export const AnotherComponent = () => {
    return <h1>Hello from AnotherComponent!</h1>;
};
Use Named Exports for Utilities and Helper Components

4. Exporting Multiple Components from the Same File

import React from "react";
import { Header, Footer } from "./components"; 
import MainContent from "./components"; 

const App = () => {
    return (
        <div>
            <Header />
            <MainContent />
            <Footer />
        </div>
    );
};

export default App;


React Things:

State: Basically 'state' holds synchronous variables. If you change the value of a state variable then the change is reflected immediately in all the places that particular variable is used.
Props: are just like arguments passed in a function or method. In React props (arguments) are passed into an HTML tag as input arguments.
Functional Components, Class Components.

React Router: 
React routing will help you to understand how routing works in an application of React. How to load the content of a specific page or how to redirect to a specific page using React Router.
For example, to redirect from the 'home' page to the 'blog' page you will have to set routing so that it can only display the content of the 'blog' page.
  
Webpack: 
Webpack is a module bundler in Javascript that helps you to maintain dependencies as static files for your project so developers don't have to do it.
Webpack also comes with loaders. Loaders help run specific tasks around your project.

Server Rendering: 
Learning this concept will help you to create components in the server and render that as HTML in your browser and when all the JavaScript modules are downloaded in the browser, React takes the stage.
It's one of the coolest features to React and it can be used with any of the back-end technologies

Why Learn React?
Before React, front-end development struggled with:

Manual DOM Manipulation: Traditional JavaScript directly modified the DOM, slowing down the performance.
Complex State Management: Maintaining UI state became messy and hard to debug.
Tight Coupling in Frameworks: Frameworks like Angular introduced complex two-way data binding that made code harder to manage.

Core Features
Virtual DOM: React updates only the changed parts of the DOM, resulting in faster rendering.
One-Way Data Binding: Ensures predictable and easy to debug data flow.
Component-Based Architecture: Breaks UI into reusable pieces, improving the code reusability and scalability.

How does React work?
React operates by creating an in-memory virtual DOM rather than directly manipulating the browser’s DOM. It performs necessary manipulations within this virtual representation before applying changes to the actual browser DOM.
  
ReactJS Virtual DOM:
  React operates by creating an in-memory virtual DOM rather than directly manipulating the browser’s DOM. It performs necessary manipulations within this virtual representation before applying changes to the actual browser DOM.
How Does the Virtual DOM Work?
Here's a breakdown of how the Virtual DOM works:
Rendering the Virtual DOM: React creates a virtual representation of the UI as a tree of JavaScript objects.(virtual representation of UI like a Object tree in js),
Updating State: It generates a new virtual DOM tree to reflect the updated state when the application state changes.
Diffing Algorithm: React compares the new Virtual DOM tree with the previous one using its efficient diffing algorithm to identify the minimal set of changes required.(important)
Updating the Real DOM: React applies only the necessary changes to the real DOM, optimizing rendering performance.
  
React - What is Diffing Algorithm?
  Diffing Algorithm in React JS differentiates the updated and previous DOM of the application. 
  DOM stores the components of a website in a tree structure.
  a new virtual DOM is created after every re-render.

  React reconciliation is how React efficiently updates the real DOM when your component state changes. Let me break it down
    What is Reconciliation?
      Reconciliation = React's process of comparing (diffing) the old Virtual DOM with the new Virtual DOM and updating only the parts of the real DOM that actually changed.
  Step-by-Step Process:
  1. State Changes---
   function Counter() {
    const [count, setCount] = useState(0);
    
    // When this runs, reconciliation starts
    const increment = () => setCount(count + 1);
    
    return <div>{count}</div>;
   }
   2. Virtual DOM Creation---
   // Old Virtual DOM (when count = 0)
{
    type: 'div',
    props: { children: 0 }
}

// New Virtual DOM (when count = 1) 
{
    type: 'div', 
    props: { children: 1 }
}
3. Diffing Algorithm
React compares these Virtual DOM trees:

// React's internal comparison:
if (oldVNode.type === newVNode.type) {  // Both are 'div'
    if (oldVNode.props.children !== newVNode.props.children) {  // 0 !== 1
        // UPDATE needed!
        realDOMNode.textContent = newVNode.props.children;  // Change text to 1
    }
}

4. Real DOM Update
Only the text content changes:
html<!-- Before -->
<div>0</div>

<!-- After (only text changes, div stays the same) -->
<div>1</div>

Advantages of Diffing Algorithm
   It enables efficient updates and reduce the work need to reflect the changes
   It enhances the performance by updating only the required components/ nodes.
   Results in faster response while change by reducing the unwanted and unnecessary re-renderings.

Limitations of the Diffing Algorithm
   While the diffing algorithm is highly efficient, there are some cases where improper use can lead to performance issues
   Missing or duplicate keys: Not providing unique keys for list items can result in unnecessary re-renders.
   Complex nested structures: In deeply nested components, the diffing process may take longer, although it is still optimized compared to manual DOM manipulation.

Missing or duplicate keys: Not providing unique keys for list items can result in unnecessary re-renders. Example below :
WITHOUT Keys (Bad Example)
function TodoList() {
  const [todos, setTodos] = useState([
    { text: "Buy milk" },
    { text: "Walk dog" },
    { text: "Code React" }
  ]);

  const addTodo = () => {
    setTodos([{ text: "New todo" }, ...todos]); // Adding at beginning
  };

  return (
    <div>
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {todos.map(todo => (
          <li>{todo.text}</li>  {/* NO KEY! */}
        ))}
      </ul>
    </div>
  );
}

What React Sees During Reconciliation:
Before adding new todo:
<ul>
  <li>Buy milk</li>    // Position 0
  <li>Walk dog</li>    // Position 1  
  <li>Code React</li>  // Position 2
</ul>

After adding new todo:
<ul>
  <li>New todo</li>    // Position 0 (NEW)
  <li>Buy milk</li>    // Position 1 (moved from 0)
  <li>Walk dog</li>    // Position 2 (moved from 1)
  <li>Code React</li>  // Position 3 (moved from 2)
</ul>

React's Confusion:
// React compares by position (index):
Position 0: "Buy milk" → "New todo"     // CHANGE TEXT
Position 1: "Walk dog" → "Buy milk"     // CHANGE TEXT  
Position 2: "Code React" → "Walk dog"   // CHANGE TEXT
Position 3: undefined → "Code React"    // CREATE NEW
Result: React updates the text of 3 existing elements + creates 1 new element = 4 DOM operations (here because of no keys there are 4 DOM operations are happened).

WITH Proper Keys (Good Example)
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Buy milk" },
    { id: 2, text: "Walk dog" }, 
    { id: 3, text: "Code React" }
  ]);
  const addTodo = () => {
    setTodos([{ id: 4, text: "New todo" }, ...todos]);
  };

  return (
    <div>
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>  {/* PROPER KEY! */}
        ))}
      </ul>
    </div>
  );
}

What React Sees During Reconciliation:
Before:
<ul>
  <li key="1">Buy milk</li>
  <li key="2">Walk dog</li>
  <li key="3">Code React</li>
</ul>

After:
<ul>
  <li key="4">New todo</li>    // NEW KEY = CREATE
  <li key="1">Buy milk</li>    // SAME KEY = KEEP
  <li key="2">Walk dog</li>    // SAME KEY = KEEP
  <li key="3">Code React</li>  // SAME KEY = KEEP
</ul>

React's Smart Recognition:
// React compares by key:
key="4": doesn't exist → "New todo"     // CREATE NEW
key="1": "Buy milk" → "Buy milk"        // NO CHANGE
key="2": "Walk dog" → "Walk dog"        // NO CHANGE  
key="3": "Code React" → "Code React"    // NO CHANGE
Result: React creates 1 new element and moves existing ones = 1 DOM operation (here we use the keys so that only one DOM operations is happening, only the creation of new node in the DOM)

 Key Takeaways:
✅ With Keys: Only new/changed items are touched
❌ Without Keys: All items after the change get recreated
💥 Duplicate Keys: Unpredictable chaos

React Fiber :
What is React Fiber?
React Fiber is React's reconciliation engine - it's the algorithm and architecture that handles how React updates components. Think of it as the "brain" that decides how and when to update your UI.
The Relationship: Virtual DOM + Reconciliation + Scheduling = React Fiber
Virtual DOM = The data structure (JavaScript objects representing UI)
Reconciliation = The process of finding what changed
React Fiber = The engine that does reconciliation + much more Study in Detail

Shadow DOM is ideal for encapsulation and managing complex UI components. (in detail)

In React One-way-databinding is allowed example data can be only throught parent to child. not can be flow through the child to parent 
but we can use callbacks to do from child to parent:
function Parent() {
    const [count, setCount] = useState(0);
    
    // Pass data DOWN and callback UP
    return (
        <div>
            <h1>Count: {count}</h1>
            <Child 
                currentCount={count}           // Data DOWN
                onIncrement={setCount}         // Callback UP
            />
        </div>
    );
}

function Child({ currentCount, onIncrement }) {
    return (
        <button onClick={() => onIncrement(currentCount + 1)}>
            Increment ({currentCount})
        </button>
    );
}
-- end of Example.

ReactJS Lifecycle
1. Initialization
This is the stage where the component is constructed with the given Props and default state. This is done in the constructor of a Component Class.

2. Mounting Phase
Constructor: The constructor method initializes the component. It’s where you set up the initial state and bind event handlers.
render(): This method returns the JSX representation of the component. It’s called during initial rendering and subsequent updates.
componentDidMount(): After the component is inserted into the DOM, this method is invoked. Use it for side effects like data fetching or setting timers.
3. Updating Phase
componentDidUpdate(prevProps, prevState): Called after the component updates due to new props or state changes. Handle side effects here.
shouldComponentUpdate(nextProps, nextState): Determines if the component should re-render. Optimize performance by customizing this method.
render(): Again, the render() method reflects changes in state or props during updates.
4. Unmounting Phase
componentWillUnmount(): Invoked just before the component is removed from the DOM. Clean up resources (e.g., event listeners, timers).

Lazy Loading in React and How to Implement it ?
Lazy Loading in React is used to initially load and render limited data on the webpage. It helps to optimize the performance of React applications. The data is only rendered when visited or scrolled it can be images.
  Lazy Loading in React:
  In React, Lazy loading is a technique that allows you to load components, modules, or assets asynchronously, improving the loading time of your application. 
  It can be achieved by using the built-in React.lazy() method and Suspense component.
    const MyComponent = React.lazy(() => import('./MyComponent'));
Approach
To implement the lazyloading in react follow the steps given below:

Firstly, Recognize the component you want to Lazy Load. These are mostly Large or complex which is not necessary for all the users when the page loads.
Import the lazy() and Suspense components from the React package
Use the lazy() function to dynamically import the component you want to lazy load:
Note that the argument to the lazy() function should be a function that returns the result of the import() function. 
Wrap the lazy-loaded component in a Suspense component, which will display a fallback UI while the component is being loaded:

import React from "react";
import { Suspense, lazy } from "react";
const Component1 = lazy(() => 
	import("../src/LazyContent/myComponent1"));
const Component2 = lazy(() => 
	import("../src/LazyContent/myComponent2"));
function App() {
	return (
		<>
			<h1> Lazy Load</h1>
			<Suspense
				fallback={<div>Component1 are loading please wait...</div>}
			>
				<Component1 />
			</Suspense>
			<Suspense
				fallback={<div>Component2 are loading please wait...</div>}
			>
				<Component2 />
			</Suspense>
		</>
	);
}

export default App;

Explanation
Lazy Loading in React can be implemented with the help of the built-in function React. lazy(). This is also known as code splitting, In which React.lazy along with webpack bundler divides the code into separate chunks, when the component is requested the chunk is loaded on demand. The use of React Suspense is to define fallback content to be displayed during asynchronous components or data loading, as shown above.

React Suspense provides better feedback to the user and improves the user experience as a user is not facing any blank screen or space while the content is being loaded. React Suspense is designed to handle the loading of the components that make asynchronous API requests. React Suspense can be used by wrapping the <Suspense> component and specifying the fallback content displayed while the component or data is loading. 

Code-splitting: It is an effective technique for optimizing the performance and efficiency of web applications, especially those with large code bases. By reducing the amount of code that needs to be loaded when a page first loads, code splitting can improve the user experience and make your application more responsive and fast. 

Advantages
Lazy loading allows you to use server resources more efficiently by loading only the resources you need. This is very important for high-traffic applications or when server resources are tight. 
A quicker initial load time can be achieved by using lazy loading, which minimizes the amount of code that must be downloaded and parsed when the page first loads. This can speed up your application's first load time greatly.     

What is Code Splitting? Code Splitting = Breaking your large JavaScript bundle into smaller chunks that are loaded only when needed.

// Everything loads at once - BIG bundle
import Home from './Home';
import About from './About';  
import Dashboard from './Dashboard';
import Profile from './Profile';
// Result: bundle.js = 2MB (loads everything immediately)

// Only load what you need, when you need it
const Home = React.lazy(() => import('./Home'));
const About = React.lazy(() => import('./About'));
// Result: 
// - main.js = 500KB (loads immediately)
// - home-chunk.js = 400KB (loads when Home is needed)
// - about-chunk.js = 300KB (loads when About is needed)

React.lazy() - How It Works:
Basic Implementation:
import React, { Suspense } from 'react';
// ✅ Lazy load components
const LazyHome = React.lazy(() => import('./components/Home'));
const LazyAbout = React.lazy(() => import('./components/About'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading Home...</div>}>
        <LazyHome />
      </Suspense>
      
      <Suspense fallback={<div>Loading About...</div>}>
        <LazyAbout />
      </Suspense>
    </div>
  );
}

// Home.js - This gets split into separate chunk
import React from 'react';

function Home() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>This component was loaded lazily!</p>
    </div>
  );
}

export default Home;  // Must be default export for lazy loading

The Flow:

User visits page
React.lazy() triggers dynamic import
Webpack creates separate chunk
Suspense shows fallback while loading
Component renders when loaded

Redux: 
In a complex application, you will have to manage states across components. Redux which is a javascript library solves this problem and helps you to maintain the application states. In Redux you store all your states in a single source.

React-Redux is a popular state management library that helps manage the application state in React applications. It helps manage an application's state in a centralized way,
 making it easier to maintain and debug, especially as the app grows in complexity.

It is based on three fundamental principles:
1) Single Source of Truth: The entire application state is stored in a single JavaScript object called the store.
2) State is Read-Only: The only way to change the state is by dispatching an action that describes the change.
3) Changes are Made with Pure Functions: Changes to the state are made using reducers, which are pure functions that take the previous state and an action, and return the new state.

Core Concepts of React-Redux
To effectively use React-Redux, you need to understand some key concepts:

1. Store
The store is a centralized object that holds the application state. It is the only place where the state can be modified.

2. Actions
An action is a plain JavaScript object that describes a change in the application state. It must have a type property and can optionally include a payload.
  const incrementAction = {
    type: 'INCREMENT',
    payload: 1
};

3. Reducers
A reducer is a pure function that specifies how the application’s state changes in response to an action. It takes the current state and an action as arguments and returns a new state.
  const counterReducer = (state = 0, action) => {
    switch (action.type) {
        case 'INCREMENT':
            return state + action.payload;
        case 'DECREMENT':
            return state - action.payload;
        default:
            return state;
    }
};

4. Dispatch
The dispatch function is used to send an action to the Redux store, triggering the reducer to process the state change.=
store.dispatch(incrementAction);

5. Selectors
A selector is a function that retrieves specific pieces of state from the Redux store. It helps to abstract the state retrieval process, making it easier to access state in a more manageable way.
const selectCount = (state) => state.count;

6. Provider
The Provider component makes the Redux store available to all the components in the application. It should wrap the entire application so that any component can access the store.

import { Provider } from 'react-redux';
<Provider store={store}>
    <App />
</Provider>;
