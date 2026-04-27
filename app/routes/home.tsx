import { title } from "process";
import type { Route } from "./+types/home";
import NavBar from "~/components/NavBar";
import { resumes } from "../../constants";
import Resume from "~/components/Resume";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResumeMind" },
    {
      name: "description",
      content:
        "An AI-powered tool that analyzes your resume and provides an instant quality score with smart improvement suggestions",
    },
  ];
}

export default function Home() {
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <NavBar />
      <section className="main-section py-16">
        <h1>Keep track of your applications and resume performance</h1>
        <h2>Check your submissions with AI-powered insights</h2>

        {resumes.length > 0 ? (
          <div className="resumes-section">
            {resumes.map((resume) => (
              <Resume key={resume.id} resume={resume} />
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
