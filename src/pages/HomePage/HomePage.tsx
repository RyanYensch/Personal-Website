import { Link } from "react-router-dom";
import { skills } from "../../content/skills/skills";
import { projects } from "../../content/projects";
import { hasProjectTag } from "../../types/projects";
import "./HomePage.css";

export default function HomePage() {
    const featured = projects.filter((project) => project.featured);

    return (
        <div className="homepage">
            <section className="hero-section">
                <div className="hero-copy">
                    <h1>Ryan Yensch</h1>
                    <p className="hero-subtitle">Mechatronics Engineering & Computer Science</p>
                    <p className="about-text">
                        I study at UNSW and work on software, embedded systems and electronics.
                    </p>
                    <div className="hero-actions">
                        <Link className="primary-link" to="/projects">View projects</Link>
                        <Link to="/career">Career</Link>
                    </div>
                </div>
                <img className="hero-logo" src="/branding/ryan-logo.svg" alt="" width={160} height={160} />
            </section>

            {featured.length > 0 && (
                <section className="home-section" aria-labelledby="featured-heading">
                    <div className="home-section-heading">
                        <h2 id="featured-heading">Featured projects</h2>
                        <Link to="/projects">All projects</Link>
                    </div>
                    <div className="featured-grid">
                        {featured.map((project) => (
                            <Link className="card featured-project" key={project.slug} to={`/projects/${project.slug}`} aria-labelledby={`featured-${project.slug}`}>
                                {project.coverImage && <img src={project.coverImage} alt="" width={48} height={48} />}
                                <h3 id={`featured-${project.slug}`}>{project.title}</h3>
                                <p>{project.summary}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <section className="home-section" aria-labelledby="skills-heading">
                <div className="home-section-heading"><h2 id="skills-heading">Technologies & skills</h2></div>
                <div className="skills-grid">
                    {Object.entries(skills).map(([category, items]) => (
                        <div key={category} className="skills-category">
                            <h3>{category}</h3>
                            <div className="tag-list">
                                {items.map((skill) => projects.some((project) => hasProjectTag(project, skill)) ? (
                                    <Link key={skill} to={`/projects?tag=${encodeURIComponent(skill)}`} className="tag skills-link">{skill}</Link>
                                ) : <span key={skill} className="tag">{skill}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
