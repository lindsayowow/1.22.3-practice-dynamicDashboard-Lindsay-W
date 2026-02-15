import React from 'react';

const TaskCount = ({ toDoList }) => {

  const completedCount = toDoList.filter(item => item.completed).length;
  const incompleteCount = toDoList.length - completedCount;

  return (
    <p>Completed tasks: {completedCount}<br></br>
      Incomplete tasks: {incompleteCount}</p>
  );
};

export default TaskCount;