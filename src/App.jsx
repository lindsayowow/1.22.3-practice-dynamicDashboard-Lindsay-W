import React from 'react';
import Greeting from './components/Greeting';
import Message from './components/Message';
import TaskList from './components/TaskList';
import TaskCount from './components/TaskCount';
import './App.css';

const App = () => {
  const currentDay = new Date().toLocaleDateString();
  const userName = "Sheri";
  const userStatus = true;
  const listItems = [
    { "task": "Shopping", "completed": false },
    { "task": "Homework", "completed": true },
    { "task": "Make Dinner", "completed": false }
  ];

  return (
    <div className="mine">
      <div className="inner">
        <Greeting name={userName} />
        <Message isPremium={userStatus} />
        <p>Today is {currentDay}</p>
        <p>Here is your current To Do List:</p>
        <ul>
          <TaskList toDoList={listItems} />
        </ul>
        <TaskCount toDoList={listItems}/>
      </div>
    </div>

  );

};
export default App;