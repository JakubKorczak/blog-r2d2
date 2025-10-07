import { topics, posts } from "../mockData";
import { http } from "msw";

export const handlers = [
  http.get("/api/topics", ({ request, params }) => {
    return Response.json(topics);
  }),
  http.get("/api/posts", ({ request, params }) => {
    const url = new URL(request.url);
    const topic = url.searchParams.get("topic");
    const filtered = topic ? posts.filter((p) => p.topic === topic) : posts;
    return Response.json(filtered);
  }),
  http.get("/api/posts/:id", ({ params }) => {
    const post = posts.find((p) => p.id === params.id);
    return post ? Response.json(post) : new Response(null, { status: 404 });
  }),
];
