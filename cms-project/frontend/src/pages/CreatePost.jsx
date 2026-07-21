import { useState } from "react";
import API from "../api/api";

function CreatePost() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("title", title);
        formData.append("content", content);
        formData.append("image", image);

        try {
            const token = localStorage.getItem("token");

            const res = await API.post("/posts", formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log(res.data);
            alert("Post Created Successfully");

        } catch (error) {
            console.log(error);
            alert("Post Creation Failed");
        }
    };

    return (
        <div>

            <h2>Create Post</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                />

                <br />

                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e)=>setContent(e.target.value)}
                />

                <br />

                <input
                    type="file"
                    onChange={(e)=>setImage(e.target.files[0])}
                />

                <br />

                <button type="submit">
                    Create Post
                </button>

            </form>

        </div>
    );
}

export default CreatePost;