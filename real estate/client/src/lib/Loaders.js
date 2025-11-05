import Request from "./Request"

export const singlePageLoader = async ({request,params}) => {
    const res = await Request("/posts/"+params.id);
    return res.data;
}

export const listPageLoader = async ({request,params}) => {
    const query = request.url.split("?")[1];
    const res = await Request("/posts?"+query);
    return res.data;
}

export const profilePageLoader = async () => {
  try {
    // Fetch all data in parallel for speed
    const [postsRes, chatsRes] = await Promise.all([
      Request("/user/profilePosts"), // should return { userPosts, savedPosts }
      Request("/chats"),             // should return all chats for logged-in user
    ]);

    return {
      userPosts: postsRes.data.userPosts,
      savedPosts: postsRes.data.savedPosts,
      chats: chatsRes.data,
    };
  } catch (err) {
    console.error("Failed to load profile data:", err);
    return { userPosts: [], savedPosts: [], chats: [] };
  }
};