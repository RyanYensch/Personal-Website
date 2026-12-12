import { logoLinks } from "../../content/links/logoLink";
import "./LinksPage.css";

export default function LinksPage() {
    return (
        <div className="linkspage">
            <header className="page-heading"><h1>Contact</h1></header>
            <div className="links-grid">
                {logoLinks.map((link) => {
                    const isEmail = link.ref.startsWith("mailto:");
                    return (
                        <a key={link.name} href={link.ref} target={isEmail ? undefined : "_blank"} rel={isEmail ? undefined : "noreferrer"} className="card link-content">
                            <img className="link-icon" src={link.img} alt="" width={40} height={40} />
                            <div className="link-text"><h2>{link.name}</h2>{isEmail && <p>{link.ref.slice("mailto:".length)}</p>}</div>
                        </a>
                    );
                })}
            </div>
        </div>
    );
}
