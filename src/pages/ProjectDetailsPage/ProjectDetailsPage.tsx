import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { projects } from "../../content/projects";
import "./ProjectDetailsPage.css";

export default function ProjectDetailsPage() {
    const { slug } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();
    const project = projects.find((item) => item.slug === slug);
    const fromProjects: unknown = state?.fromProjects;
    const fromList = typeof fromProjects === "string" && (fromProjects === "" || fromProjects.startsWith("?"));
    const back = `/projects${fromList ? fromProjects : ""}`;

    const backLink = (
        <Link className="back-link" to={back} onClick={(event) => {
            if (fromList && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                void navigate(-1);
            }
        }}>Back to projects</Link>
    );

    if (!project) {
        return <div className="empty-state">{backLink}<h1>Project not found</h1></div>;
    }

    const links = [
        { label: "GitHub", url: project.links?.github },
        { label: "Live project", url: project.links?.deployment },
        { label: "Documentation", url: project.links?.doc },
    ];

    return (
        <article className="project-details-page">
            {backLink}
            <header className="details-header">
                <div className="project-info">
                    {project.coverImage && <img src={project.coverImage} className={`project-img${project.coverImageVariant === "wide" ? " project-img-wide" : ""}`} alt="" width={56} height={56} />}
                    <h1>{project.title}</h1>
                </div>
                <p className="details-summary">{project.summary}</p>
                <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                {links.some(({ url }) => url) && <div className="project-links">{links.map(({ label, url }) => url && <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}</div>}
            </header>
            {!!project.media?.length && (
                <section className="project-media" aria-label={`${project.title} media`}>
                    {project.media.map((media, index) => (
                        <figure key={`${media.src}-${index}`} className="media-figure">
                            {media.type === "video" ? (
                                <video controls playsInline preload="none" poster={media.poster} src={media.src} aria-label={media.alt} className="project-media-video">Your browser does not support embedded video.</video>
                            ) : (
                                <img src={media.src} alt={media.alt} loading="lazy" decoding="async" width={media.width} height={media.height} />
                            )}
                            {media.caption && <figcaption>{media.caption}</figcaption>}
                        </figure>
                    ))}
                </section>
            )}
            {project.sections?.map((section, index) => (
                <section key={`${section.heading}-${index}`} className="project-section">
                    <h2>{section.heading}</h2><p>{section.body}</p>
                </section>
            ))}
        </article>
    );
}
