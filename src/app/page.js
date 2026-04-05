"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/supabaseClient";

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses();
  }, []);

  async function getCourses() {
    const { data, error } = await supabase
      .from("Courses") // IMPORTANT: capital C
      .select("*");

    if (error) {
      console.log("ERROR:", error);
    } else {
      console.log("COURSES:", data);
      setCourses(data);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>IPPN Courses</h1>

      {courses.length === 0 && <p>Loading courses...</p>}

      {courses.map((course) => (
        <Link href={`/courses/${course.id}`} key={course.id}>
          <div
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "10px 0",
              cursor: "pointer",
            }}
          >
            <h2>{course.title}</h2>
            <p>{course.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}