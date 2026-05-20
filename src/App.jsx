import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Form from './Form';
import { addTask, deleteTask, updateTask } from './store/todoSlice';
import './App.css';

function App() {

    let data = useSelector((state) => state.todo);

    let dispatch = useDispatch();

    const [text, setText] = useState("");
    const [editIndex, setEditIndex] = useState(-1);

    function handleSubmit(e) {

        e.preventDefault();

        if (text.trim() === "") {
            alert("Enter Task");
            return;
        }

        if (editIndex === -1) {

            dispatch(addTask(text));

        } else {

            dispatch(updateTask({
                index: editIndex,
                value: text
            }));

            setEditIndex(-1);

        }

        setText("");
    }

    return (

        <div className="container">
            <h1>TODO_List  using REDUX-TOOLkit</h1>
            <Form
                text={text}
                setText={setText}
                handleSubmit={handleSubmit}
                editIndex={editIndex}
            />

            <ul>

                {data.arr.map((item, ind) => (

                    <li key={ind}>

                        {item}

                        <div className="">
                            <button onClick={() => dispatch(deleteTask(ind))}>
                            Delete
                        </button>

                        <button onClick={() => {
                            setEditIndex(ind);
                            setText(item);
                        }}>
                            Edit
                        </button>
                        </div>

                    </li>

                ))}

            </ul>

        </div>
    )
}

export default App