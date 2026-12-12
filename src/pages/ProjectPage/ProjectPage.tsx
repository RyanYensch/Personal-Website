import { Link, useSearchParams } from "react-router-dom";
import { projects } from "../../content/projects";
import { hasProjectTag, searchProjects, type Project } from "../../types/projects";
import "./ProjectPage.css";

export default function ProjectPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedTag = searchParams.get("tag");
    const searchTerm = searchParams.get("q") ?? selectedTag ?? "";
    const searchedProjects = searchParams.has("q") || selectedTag === null
        ? searchProjects(projects, searchTerm)
        : projects.filter((project) => hasProjectTag(project, selectedTag));

    function updateSearch(value: string) {
        setSearchParams((previous) => {
            const next = new URLSearchParams(previous);
            next.delete("tag");
            if (value) next.set("q", value);
            else next.delete("q");
            return next;
        }, { replace: true, preventScrollReset: true });
    }

    return (
        <div className="projectpage">
            <header className="page-heading">
                <h1>Projects</h1>
            </header>
            <div className="project-search">
                <input id="project-search" type="search" aria-label="Search projects" placeholder="Search projects" value={searchTerm} onChange={(event) => updateSearch(event.target.value)} className="field" />
            </div>
            {searchedProjects.length ? (
                <div className="project-grid">
                    {searchedProjects.map((project) => <ProjectCard key={project.slug} project={project} search={searchParams.toString()} />)}
                </div>
            ) : (
                <div className="empty-state">
                    <h2 role="status">No matching projects</h2>
                    <button className="clear-search" type="button" onClick={() => updateSearch("")}>Clear search</button>
                </div>
            )}
        </div>
    );
}

function ProjectCard({ project, search }: { project: Project; search: string }) {
    return (
        <Link className="card project-link" to={`/projects/${project.slug}`} state={{ fromProjects: search ? `?${search}` : "" }} aria-labelledby={`project-${project.slug}`}>
            <div className="project-info">
                {project.coverImage && <img src={project.coverImage} className={`project-img${project.coverImageVariant === "wide" ? " project-img-wide" : ""}`} alt="" width={56} height={56} loading="lazy" decoding="async" />}
                <h2 id={`project-${project.slug}`}>{project.title}</h2>
            </div>
            <p className="project-summary">{project.summary}</p>
            <div className="tag-list">
                {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
        </Link>
    );
}
