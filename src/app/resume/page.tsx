import { redirect } from "next/navigation";

export const metadata = {
  title: "博客 | 徐梓恒",
  description: "文章、教程与近况。",
};

export default function ResumePage() {
  redirect("/blogs");
}
