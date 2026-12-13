
import { useContext } from "react";
import { PostContext } from "../post.context";
import { getAllFeed , createPost} from "../services/api.post";

export function usePost() {
    const context = useContext(PostContext);
    const { loading, setLoading, feed, setFeed } = context;

    async function handlegetFeed() {
        try {
            setLoading(true);

            const data = await getAllFeed();

            // console.log(data.post);

            setFeed(data.post);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleCreatePost(imageFile, caption){
        setLoading(true)
        const res = await createPost(imageFile,caption)
        setFeed([res.post,...feed])
        setLoading(false)
    }

    return {
        loading,
        feed,
        handlegetFeed,
        handleCreatePost
    };
}
