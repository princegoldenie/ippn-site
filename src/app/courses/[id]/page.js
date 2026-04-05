import { supabase } from "@/supabaseClient";

export default async function CoursePage({ params }) {
  const resolvedParams = await params; // ✅ FIX HERE
  const id = resolvedParams.id;

  console.log("COURSE ID:", id);

  const { data, error } = await supabase
    .from("Courses")
    .select("*")
    .eq("id", id)
    .single();

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Error loading course</h2>
        <p>{JSON.stringify(error)}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{data.title}</h1>
      <p>{data.description}</p>

      <hr />

      <h3>Course Content Coming Soon...</h3>
    </div>
  );
}