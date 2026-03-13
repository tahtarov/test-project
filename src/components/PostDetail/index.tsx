import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";

import { postsApi } from "../../api/postsApi";
import { Comment } from "../Comment";

export const PostDetail = () => {
  const { postId } = useParams<{ postId: string }>();
  const id = Number(postId);

  const {
    data: post,
    isLoading: postLoading,
    error: postError,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: () => postsApi.getPostById(id),
    enabled: !isNaN(id),
  });

  const {
    data: comments,
    isLoading: commentsLoading,
    error: commentsError,
  } = useQuery({
    queryKey: ["comments", id],
    queryFn: () => postsApi.getCommentsForPost(id),
    enabled: !isNaN(id),
  });

  if (postLoading) {
    return <div className="loading">Loading post…</div>;
  }

  if (postError || !post) {
    return (
      <div className="error">
        Error loading post:{" "}
        {postError instanceof Error ? postError.message : "Post not found"}
      </div>
    );
  }

  return (
    <div className="post-detail">
      <Link to="/" className="font-medium text-fg-brand hover:underline">
        ← Back to posts
      </Link>

      <div className="mx-auto lg:mx-0 mt-8">
        <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
          {post.title}
        </h2>
        <p className="mt-8 text-lg/8 text-gray-600">{post.body}</p>
      </div>

      <section className="comments mt-12">
        <h2>Comments ({comments?.length || 0})</h2>
        {commentsLoading && <p>Loading comments…</p>}
        {commentsError && <p className="error">Failed to load comments.</p>}
        {comments && comments.length > 0 ? (
          <div className="comments__list">
            {comments.map((comment) => (
              <Comment key={comment.id} comment={comment} />
            ))}
          </div>
        ) : (
          !commentsLoading && <p>No comments yet.</p>
        )}
      </section>
    </div>
  );
};
