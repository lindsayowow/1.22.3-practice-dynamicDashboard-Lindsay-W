// 3. Render a Task List: 
// ○ Create an array of task objects, each with a taskName and completed  status.  
// ○ Use the map method to render each task of these in a list. Show the  task name with: 
// ■ A  ✅  emoji if it’s completed. 
// ■ A  ❌  emoji if it’s not completed. 


import React from 'react';

const TaskList = ({ toDoList }) => {
    return (
        <>
            {toDoList.map((item, index) => (
                <li key={index}
                    className={item.completed ? "completed" : ""}>
                    {item.completed ? "✅" : "❌"} - {item.task}
                </li>
            ))}
        </>
    );
};

export default TaskList;