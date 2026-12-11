import React from "react";
import "./team.css";

const people = [
  {
    "name": "Karim Haddadin",
    "role": "Dispute Operations",
    "bio": "Karim maps case preparation across intake, source review and handoff to the investigator responsible for the determination.",
    "image": "/team-portraits/karim-haddadin.jpg"
  },
  {
    "name": "Nia Waverly",
    "role": "Workflow Design",
    "bio": "Nia designs the review screens that show where each fact came from and which questions remain open.",
    "image": "/team-portraits/nia-waverly.jpg"
  },
  {
    "name": "Celia Montrose",
    "role": "Evidence Review",
    "bio": "Celia defines how a file distinguishes a documented fact from an unresolved question before it reaches an investigator.",
    "image": "/team-portraits/celia-montrose.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-disputetrail" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Seattle, United States</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the DisputeRail team</Heading>
          <p>We study how credit-union investigators assemble a dispute file and decide what needs a closer look.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
