import React from "react";
import Contact from "./contactForm";

export default async function page({ searchParams }) {
  const { course } = await searchParams;
  return <Contact courseSlug={course} />;
}
