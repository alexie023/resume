import React from "react";
import "./App.css";

function CvJobItem(props) {
  return (
    <div className="cv-job-item">
      <div className="cv-job-year">{props.year}</div>
      <div className="cv-job-details">
        <h4 className="cv-job-title">{props.title}</h4>
        <div className="cv-job-company">{props.company}</div>
        <ul>
          <li>{props.task1}</li>
          {props.task2 && <li>{props.task2}</li>}
          {props.task3 && <li>{props.task3}</li>}
          {props.task4 && <li>{props.task4}</li>}
        </ul>
      </div>
    </div>
  );
}

function CvSidebar() {
  return (
    <div className="cv-sidebar">
      <div className="cv-photo">
        <img
          src="https://scontent.fcrk1-5.fna.fbcdn.net/v/t39.30808-1/548217376_2239262529830871_5032237230917782514_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=105&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeHJ1hmR-S107kSR2nsxNdxVvjxffZBi9R--PF99kGL1H99H6TZZB-gPa43qkpnbyjQ1PizLQ9PGwAycrQnwDCPD&_nc_ohc=z_sosLBDV-kQ7kNvwEkZncy&_nc_oc=Adnzrwe6LuB6bBH4JayW-PiH9i8mHVg0eVYf-X7-Z6Bpgkmqbtq1uEmPfmkpHKaRbbQ&_nc_zt=24&_nc_ht=scontent.fcrk1-5.fna&_nc_gid=j2WLOyzh3NTecvWMB9q8lw&oh=00_AfntXTwqX4jD6VtaHycUS6SvU3Ai1aXCdxcrYKLfm5kAoA&oe=69473161"
          alt="profile"
        />
      </div>

      <h1 className="cv-name">Alexie T. Sunga</h1>

      <div className="cv-card">
        <div className="cv-card-header">Contact</div>
        <div className="cv-card-body cv-contact">
          <p className="cv-label">Address</p>
          <p className="cv-text">San jose San simon pampanga</p>

          <p className="cv-label">Phone</p>
          <p className="cv-text">0929-353-5468</p>

          <p className="cv-label">E-mail</p>
          <p className="cv-text">atsunga.student@ua.edu.ph</p>
        </div>
      </div>

      <div className="cv-card">
        <div className="cv-card-header">Skills</div>
        <div className="cv-card-body">
          <ul>
            <li>CCNA: Introduction to Networks – Cisco Networking Academy</li>
            <li>Skilled in Graphic Design, Photography, and Video Editing</li>
            <li>
              Experienced in Digital Marketing, IT Troubleshooting, and
              Networking
            </li>
            <li>
              Proficient in Critical Thinking, Communication, and Project
              Management
            </li>
            <li>
              Strong foundation in Computer Literacy with Creativity and
              Leadership
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CvMain() {
  return (
    <div className="cv-main">
      {/* ✅ Summary Section */}
      <section className="cv-summary">
        <p>
          Dedicated IT student with solid knowledge in computer systems, network troubleshooting, and technical support. Proficient with hardware/software operations and digital tools. Demonstrates excellent interpersonal abilities, collaborative mindset, and analytical thinking with enthusiasm for advancing skills in the IT industry.
        </p>
      </section>

      {/* ✅ Education Section */}
      <section className="cv-section">
        <div className="cv-section-header">
          <h2 className="cv-section-title">Education</h2>
        </div>

        <div className="cv-entry">
          <div className="cv-entry-left"></div>
          <div className="cv-entry-right">
            <h3 className="cv-degree">
              University Of Assumption / BS in Information Technology
            </h3>
            <p className="cv-school">
              2024 - Present, Del Pilar, Pampanga
            </p>
          </div>
        </div>

       
      </section>

   {/* ✅ Experience Section */}
<section className="cv-section">
  <div className="cv-section-header">
    <h2 className="cv-section-title">Experience</h2>
  </div>

  <CvJobItem
    year="2024 – Present"
    title="IT Student"
    company="University of Assumption"
    task1="Mastering core concepts in computer architecture, network systems, and system maintenance."
    task2="Implementing IT competencies through practical laboratory work and academic initiatives."
  />

  <CvJobItem
    year="2023 – 2024"
    title="Technical Support Assistant"
    company="School IT Support"
    task1="Assisted classmates with technical issues and system troubleshooting."
    task2="Enhanced organizational and problem-solving abilities through collaborative IT support."
  />

  <CvJobItem
    year="2022 – 2023"
    title="IT Essentials Certification"
    company="Professional Development"
    task1="Completed comprehensive training in computer hardware, software installation, and system configuration."
    task2="Developed expertise in diagnosing technical issues and resolving common system problems."
  />
</section>
    </div>
  );
}

export default function App() {
  return (
    <div className="cv-wrapper">
      <CvSidebar />
      <CvMain />
    </div>
  );
}
