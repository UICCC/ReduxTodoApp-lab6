📱 Project Overview

This project is a simple Todo List app built using React Native and Redux Toolkit.
It demonstrates how to manage application state globally using Redux, including adding, toggling, deleting, and filtering todos.
The goal of this lab was to practice connecting React Native components to a Redux store, debugging with Redux DevTools, and understanding the Redux data flow.

⚙️ Features

➕ Add new todos

 Toggle todo completion state

 Delete existing todos

 Filter todos by All, Active, or Completed

 State managed globally with Redux Toolkit

 Redux DevTools integration for state inspection and debugging

Redux Structure

Store:

Configured using configureStore from Redux Toolkit in src/store/index.js.

Combines all slices (currently todosSlice).

DevTools enabled for debugging.

Slice:

Located in src/store/todosSlice.js.

Contains:

addTodo – Adds a new todo item

toggleTodo – Marks a todo as completed or active

deleteTodo – Removes a todo from the list

setFilter – Filters todos based on completion state

Component Connection:

useSelector() used to read state from the store.

useDispatch() used to send actions from the UI to Redux.

All Redux logic connected in TodoListScreen.js.

 Redux Flow

User interacts with UI (e.g., clicks “Add Todo”).

Component dispatches an action (e.g., addTodo).

Reducer in todosSlice updates the state in the Redux store.

React re-renders the component with the updated todo list.

 Testing and Debugging

Run the app using:

npx react-native run-android


or

npx react-native run-ios


Open React Native Debugger (port 8081).

Verify Redux state updates in the Redux tab after each action.

Ensure UI matches the updated Redux state (todos appear, toggle, or delete correctly).
 Screenshots Required

All Todos View (complete list)

Active Todos View (incomplete only)

Completed Todos View

Redux DevTools showing state tree

🗂️ Project Structure
src/
 ├── screens/
 │    └── TodoListScreen.js
 ├── store/
 │    ├── index.js
 │    └── todosSlice.js
App.js

 Technologies Used

React Native

Redux Toolkit

React Redux Hooks (useSelector, useDispatch)

React Native Vector Icons

React Native Debugger / Redux DevTools

🚀 How to Run the Project

Install dependencies

npm install


Start Metro bundler

npx react-native start


Run the app

npx react-native run-android


or

npx react-native run-ios


Open React Native Debugger

Make sure it’s listening on port 8081.

Enable “Debug JS Remotely” in your app.

Check Redux tab to inspect actions and state.

🧩 Sample Todos (Initial State)
[
  { id: 1, text: 'Learn Redux', completed: false },
  { id: 2, text: 'Complete Lab 6', completed: true },
  { id: 3, text: 'Submit report', completed: false }
]

📖 Learning Reflection

This lab helped me understand how Redux makes state management easier and more predictable in React Native apps. By using Redux Toolkit, I learned how to simplify boilerplate code and structure a clean data flow. Using Redux DevTools also improved my debugging skills and gave me better insight into how actions and reducers interact to update state in real time.