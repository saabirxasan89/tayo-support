import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { CourseForm } from "@/app/components/module-forms";

export default async function NewCoursePage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/courses">Koorsooyin</Link><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">INSTRUCTOR PORTAL</p><h1>Soo gudbi koorso</h1><CourseForm/></section></main>;
}
