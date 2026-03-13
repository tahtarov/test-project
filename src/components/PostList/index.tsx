import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { postsApi } from "../../api/postsApi";
import { PostCard } from "../PostCard";

export const PostList = () => {
  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: postsApi.getPosts,
  });

  if (isLoading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return (
      <div className="error">
        Error loading posts:{" "}
        {error instanceof Error ? error.message : "Unknown error"}
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-2xl lg:mx-0">
        <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
          Personal blog
        </h2>
        <p className="mt-2 text-lg/8 text-gray-600">
          Learn how to grow your development experience.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        {posts?.map((post) => (
          <Link key={post.id} to={`/post/${post.id}`}>
            <PostCard key={post.id} post={post} />
          </Link>
        ))}
      </div>
    </>
  );
};
