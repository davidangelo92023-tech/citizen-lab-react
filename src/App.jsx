import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Digital citizenship starts with checking</h1>
      <p>Lesson plans and tools for checking where pictures come from.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Keep it classroom-safe; use provided images.</small></p>
    </main>
  );
}
