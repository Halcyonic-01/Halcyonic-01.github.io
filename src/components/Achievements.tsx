import Image from "next/image";
import { achievements, education } from "@/lib/data";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  return (
    <section id="profile" className="site-section profile-section">
      <div className="container-page">
        <SectionHeading eyebrow="About me" title="The engineer behind it." />
        <div className="profile-layout">
          <Reveal className="profile-intro">
            <Image
              src="/avatar.jpg"
              width={192}
              height={192}
              sizes="(max-width: 600px) 100px, 160px"
              alt={`Portrait of ${site.name}`}
              className="profile-photo"
            />
            <div>
              <h3>{site.name}</h3>
              <p>
                I&apos;m looking to join a cross-functional team that values
                correctness, accessibility, reliable delivery and the person on
                the other end of the screen.
              </p>
              <p>
                I gravitate toward engineering problems that are hard to get
                right, and care about performance, maintainability and software
                that lasts.
              </p>
              <a className="text-link" href={site.resume}>
                View résumé <ArrowUpRight />
              </a>
            </div>
          </Reveal>
          <Reveal className="education">
            <p className="micro">Education</p>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <span>
              {education.period} · {education.location}
            </span>
          </Reveal>
        </div>
        <Reveal className="achievements">
          <div className="achievements-heading">
            <h3>Hackathon results</h3>
            <p>2025</p>
          </div>
          {achievements.map((item) => (
            <div className="achievement-row" key={item.event}>
              <strong>{item.place}</strong>
              <div>
                <h4>{item.event}</h4>
                <p>
                  {item.host} · {item.detail}
                </p>
              </div>
              <span>{item.date}</span>
            </div>
          ))}
        </Reveal>
        <blockquote className="profile-quote">
          “Talk is cheap. Show me the code.” <cite>— Linus Torvalds</cite>
        </blockquote>
      </div>
    </section>
  );
}
