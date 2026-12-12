import React from "react";
import { useState } from "react";

function youtube() {
    const [count, setCount] = useState(500);
    const [liked, setLiked] = useState(false);

    const [value, setValue] = useState('');
    const [comments, setComments] = useState([]);

    const [editIndex, setEditIndex] = useState(null)
    const [editValue, setEditValue] = useState('')


    function handleKeyDown(e) {
        if (e.key === 'Enter' && value.trim() !== '') {
            setComments([...comments, value]);
            setValue('');
        }
    }

    function handleLike() {
        if (!liked) {
            setCount(count + 1);
            setLiked(true);
        } else {
            setCount(count - 1);
            setLiked(false);
        }
    }

    function handleEdit(index) {
        setEditIndex(index)
        setEditValue(comments[index])
    }
    function handleSave() {
        const updatedComments = [...comments]

        updatedComments[editIndex] = editValue

        setComments(updatedComments)
        setEditIndex(null)
    }

    return (
        <div className="youtube">
            <h2>Youtube</h2>
            <div className="part-youtube">
                <img src="src/assets/NKdX6ifYgEIsr2M2OE4rNrtLgWT2P6Xy_medium.jpg" alt="" />
                <div className="buttons">
                    <div className="buttons-part-1">
                        <i class="fa-solid fa-thumbs-up" onClick={handleLike} style={{ color: liked ? "red" : "black" }}></i>
                        <span>{count}</span>
                    </div>
                    <div className="buttons-part-2">
                        <i class="fa-solid fa-comment"></i>:
                        <span>{comments.length}</span>
                    </div>
                </div>
            </div>
            <div className="part-2-youtube">
                <input type="text" value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={handleKeyDown} placeholder="Write comment" />
                <div>
                    {comments.map((comment, index) => (
                        <h2 className="mini-card" key={index}>{comment}</h2>
                    ))}

                    {/* {comments.map((comment, index) => (
                        <div className="mini-card" key={index}>

                            {editIndex === index ? (

                                <>
                                    <input
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                    />

                                    <button onClick={handleSave}>
                                        Save
                                    </button>
                                </>

                            ) : (

                                <>
                                    <h2>{comment}</h2>

                                    <button onClick={() => handleEdit(index)}>
                                        Edit
                                    </button>
                                </>

                            )}

                        </div>
                    ))} */}
                </div>
            </div>
        </div>
    )
}

export default youtube