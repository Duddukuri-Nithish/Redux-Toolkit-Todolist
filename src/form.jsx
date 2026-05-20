import React from 'react'

function Form({ text, setText, handleSubmit, editIndex }) {

    return (

        <div>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <button type="submit">
                    {editIndex === -1 ? "Add" 
                    : "Update"}
                </button>

            </form>

        </div>
    )
}

export default Form