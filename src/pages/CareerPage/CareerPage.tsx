import { Link } from "react-router-dom";
import type { Career, CareerCategory } from "../../types/career";
import { Careers } from "../../content/careers/careers";
import "./CareerPage.css";

const sections: { category: CareerCategory; title: string }[] = [
    { category: "work", title: "Work experience" },
    { category: "education", title: "Education" },
    { category: "leadership", title: "Leadership & community" },
    { category: "professional", title: "Professional development" },
    { category: "awards", title: "Awards & achievements" },
];

export default function CareerPage() {
    return (
        <div className="careerpage">
            <header className="page-heading"><h1>Career</h1></header>
            <nav className="career-index" aria-label="Career sections">
                {sections.filter(({ category }) => Careers.some((item) => item.category === category)).map(({ category, title }) => <Link to={`#${category}`} key={category} preventScrollReset>{title}</Link>)}
            </nav>
            {sections.map(({ category, title }) => {
                const items = Careers.filter((item) => item.category === category);
                if (!items.length) return null;
                return (
                    <section key={category} id={category} className="career-section" aria-labelledby={`${category}-heading`}>
                        <h2 id={`${category}-heading`}>{title}</h2>
                        <div className="career-list">{items.map((career) => <CareerCard key={`${career.title}-${career.employer}-${career.start}`} career={career} />)}</div>
                    </section>
                );
            })}
        </div>
    );
}

function CareerCard({ career }: { career: Career }) {
    const links = [
        { label: "Official listing", url: career.links?.official },
        { label: "Certificate", url: career.links?.certificate },
        { label: "Related link", url: career.links?.related },
    ];
    return (
        <article className="career-entry">
            <div className={`career-header${career.coverImage ? "" : " career-header-no-image"}`}>
                {career.coverImage && <img src={career.coverImage} alt="" className="career-img" width={48} height={48} loading="lazy" decoding="async" />}
                <div className="career-title"><h3>{career.title}</h3><p>{career.employer}</p></div>
                <p className="career-dates">{career.start === career.end ? career.start : `${career.start} to ${career.end}`}</p>
            </div>
            <p className="career-summary">{career.summary}</p>
            {career.points.length > 0 && <ul className="career-points">{career.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            <div className="tag-list">{career.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
            {links.some(({ url }) => url) && <div className="career-links">{links.map(({ label, url }) => url && <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}</div>}
        </article>
    );
}
