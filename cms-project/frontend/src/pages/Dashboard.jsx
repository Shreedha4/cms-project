import { useEffect, useState } from "react";
import API from "../api/api";
import EditPost from "./EditPost";
function Dashboard() {

    const [posts, setPosts] = useState([]);
    const [editPost, setEditPost] = useState(null);
    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await API.get("/posts");
            console.log("Posts:", res.data);
            setPosts(res.data);
        } catch (error) {
            console.log("Error:", error);
        }
    };

    const deletePost = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/posts/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            fetchPosts();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>

            <h2>Dashboard</h2>

            {posts.map((post) => (
                <div key={post._id}>

                    <h3>{post.title}</h3>

                    <p>{post.content}</p>
{post.image && (
    <img
        src={`http://localhost:5000/uploads/${post.image}`}
        alt={post.title}
        width="200"
    />
)}
<button onClick={() => setEditPost(post)}>
    Edit
</button>

<button onClick={() => deletePost(post._id)}>
    Delete
</button>

                    <hr />

                </div>
            ))}
 {editPost && (
                <EditPost post={editPost} />
            )}

        </div>
    );
}

export default Dashboard;