import { useState } from "react";
import API from "../api/api";

function EditPost({ post }) {

    const [title, setTitle] = useState(post.title);
    const [content, setContent] = useState(post.content);

    const updatePost = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await API.put(`/posts/${post._id}`, {
                title,
                content
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Post Updated Successfully");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <form onSubmit={updatePost}>

            <input
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
            />

            <br />

            <textarea
                value={content}
                onChange={(e)=>setContent(e.target.value)}
            />

            <br />

            <button>
                Update Post
            </button>

        </form>
    );
}

export default EditPost;