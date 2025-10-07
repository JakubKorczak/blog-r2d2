import { useParams, Link } from "react-router-dom";
import { usePost } from "../hooks/usePosts";

export default function PostDetail() {
  const { id } = useParams();

  const { data: post, isLoading, isError, error } = usePost(id);

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Ładowanie posta...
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

  if (!post) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Post nie został znaleziony
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link
        to={`/${post.topic}`}
        className="ml-12 mb-4 block transition-colors duration-200"
        style={{ color: "var(--text-secondary)" }}
        onMouseEnter={(e) => (e.target.style.color = "var(--text-main)")}
        onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}
      >
        ← Powrót
      </Link>
      <h2
        className="text-3xl font-bold mb-4"
        style={{ color: "var(--text-main)" }}
      >
        {post.title}
      </h2>
      <p
        className="mb-8 leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {post.content}
      </p>
    </div>
  );
}
