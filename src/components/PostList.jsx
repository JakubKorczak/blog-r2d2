import { Link, useParams } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";

export default function PostList() {
  const { topicId } = useParams();

  // Domyślny temat jeśli nie ma topicId
  const effectiveTopic = topicId || "react";

  const {
    data: posts = [],
    isLoading,
    isError,
    error,
  } = usePosts(effectiveTopic);

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Ładowanie postów...
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg text-red-500">
            Błąd podczas ładowania: {error.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2
        className="text-2xl font-bold ml-12 mb-6"
        style={{ color: "var(--text-main)" }}
      >
        Posty
      </h2>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              to={`/${post.topic}/${post.id}`}
              className="block transition-colors duration-200 rounded p-4 shadow-lg border"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
              onMouseEnter={(e) =>
                (e.target.style.backgroundColor = "var(--bg-card-hover)")
              }
              onMouseLeave={(e) =>
                (e.target.style.backgroundColor = "var(--bg-card)")
              }
            >
              <h3
                className="text-xl font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                {post.title}
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
