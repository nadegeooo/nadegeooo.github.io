import { useState } from "react";
import { site } from "../site";

// Profile column on the left: photo, name, short bio and links.
export function Sidebar() {
  const { author } = site;
  const [open, setOpen] = useState(false);
  return (
    <div className="sidebar sticky">
      <div itemScope itemType="http://schema.org/Person">
        <div className="author__avatar">
          <img src={author.avatar} className="author__avatar" alt={author.name} fetchPriority="high" />
        </div>
        <div className="author__content">
          <h3 className="author__name">{author.name}</h3>
          <p className="author__bio">{author.bio}</p>
        </div>
        <div className="author__urls-wrapper">
          <button className={`btn btn--inverse${open ? " open" : ""}`} type="button" onClick={() => setOpen((o) => !o)}>
            Follow
          </button>
          <ul className="author__urls social-icons" style={open ? { display: "block" } : undefined}>
            <li className="author__desktop">
              <i className="fas fa-fw fa-location-dot icon-pad-right" aria-hidden="true"></i>
              {author.location}
            </li>
            <li className="author__desktop">
              <i className="fas fa-fw fa-building-columns icon-pad-right" aria-hidden="true"></i>
              {author.employer}
            </li>
            <li>
              <a href={`mailto:${author.email}`}>
                <i className="fas fa-fw fa-envelope icon-pad-right" aria-hidden="true"></i>Email
              </a>
            </li>
            <li>
              <a href={`https://github.com/${author.github}`}>
                <i className="fab fa-fw fa-github icon-pad-right" aria-hidden="true"></i>GitHub
              </a>
            </li>
            <li>
              <a href={`https://www.linkedin.com/in/${author.linkedin}`}>
                <i className="fab fa-fw fa-linkedin icon-pad-right" aria-hidden="true"></i>LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
