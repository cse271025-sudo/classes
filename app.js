const { useState } = React;

function App() {
  const [selectedLevel, setSelectedLevel] = useState("any");

  const courses = [
    {
      id: 1,
      name: "Full‑Stack Web Foundations",
      level: "beginner",
      duration: "8 weeks",
      nextStart: "Jan 6",
      tags: ["HTML · CSS · JS", "Live projects"],
    },
    {
      id: 2,
      name: "Modern React & UI Systems",
      level: "intermediate",
      duration: "6 weeks",
      nextStart: "Jan 13",
      tags: ["Hooks · Routing", "Design systems"],
    },
    {
      id: 3,
      name: "Data Structures for Interviews",
      level: "intermediate",
      duration: "5 weeks",
      nextStart: "Jan 20",
      tags: ["Algorithms", "Weekly mock rounds"],
    },
    {
      id: 4,
      name: "Python for Data & Automation",
      level: "beginner",
      duration: "5 weeks",
      nextStart: "Jan 27",
      tags: ["Pandas · APIs", "Automation"],
    },
    {
      id: 5,
      name: "System Design Essentials",
      level: "advanced",
      duration: "4 weeks",
      nextStart: "Feb 3",
      tags: ["Scalability", "Case studies"],
    },
    {
      id: 6,
      name: "UI/UX for Developers",
      level: "beginner",
      duration: "3 weeks",
      nextStart: "Feb 10",
      tags: ["Figma basics", "Design critiques"],
    },
  ];

  const filteredCourses =
    selectedLevel === "any"
      ? courses
      : courses.filter((c) => c.level === selectedLevel);

  return (
    <div>
      <Header />
      <Hero />
      <Main
        courses={filteredCourses}
        selectedLevel={selectedLevel}
        onLevelChange={setSelectedLevel}
      />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="app-header">
      <div className="logo">
        <div className="logo-mark">B</div>
        <div className="logo-text">
          <span className="logo-title">BrightPath</span>
          <span className="logo-subtitle">Online Classes</span>
        </div>
      </div>
      <div className="header-right">
        <span className="pill pill--primary">
          <span></span> Live cohorts
        </span>
        <button className="nav-link">Curriculum</button>
        <button className="nav-link">Instructors</button>
        <button className="nav-link nav-link--primary">Sign in</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="badge">
          <span className="badge-dot" />
          Applications now open · January 2026 cohorts
        </div>
        <h1 className="hero-heading">
          A clean way to run modern{" "}
          <span className="hero-highlight">online classes.</span>
        </h1>
        <p className="hero-subtitle">
          Design, schedule and deliver live, project‑based classes with a
          platform your students actually enjoy using.
        </p>

        <div className="hero-meta">
          <div className="pill pill--accent">
            <span></span> 12–18 students per group
          </div>
          <div className="pill">
            <span></span> Live sessions · recordings included
          </div>
        </div>

        <div className="hero-actions">
          <button className="btn btn-primary">
            Get a class demo <span>→</span>
          </button>
          <button className="btn btn-ghost">Browse upcoming batches</button>
        </div>

        <div className="hero-footnote">
          <strong>4.9/5 average rating</strong>
          <span className="divider-dot" />
          <span>Trusted by working professionals and university students.</span>
        </div>
      </div>

      <div className="hero-right">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Today&apos;s live schedule</div>
              <div className="panel-subtitle">All times shown in your local timezone</div>
            </div>
            <div className="panel-dots">
              <span className="dot dot--red" />
              <span className="dot dot--amber" />
              <span className="dot dot--green" />
            </div>
          </div>

          <div className="schedule-list">
            <ClassRow
              name="React & UI Systems"
              detail="Module 02 · State & data flow"
              time="6:00 – 7:15 PM"
              status="Live now"
              variant="active"
            />
            <ClassRow
              name="Data Structures Lab"
              detail="Week 3 · Trees & graphs"
              time="7:30 – 8:45 PM"
              status="Starts in 1h 12m"
            />
            <ClassRow
              name="System Design Clinic"
              detail="Office hours & Q/A"
              time="9:00 – 9:45 PM"
              status="Office hours"
            />
          </div>

          <div className="panel-footer">
            <span>
              <strong>3</strong> live sessions today
            </span>
            <div className="tag-group">
              <span className="tiny-pill tiny-pill--filled">Auto‑recording on</span>
              <span className="tiny-pill">Attendance tracking</span>
            </div>
          </div>
        </div>

        <div className="floating-card">
          <span className="label">Student progress</span>
          <span className="value">82% average completion</span>
          <span className="label">Feedback window</span>
          <span className="value">Opens after each class</span>
        </div>
      </div>
    </section>
  );
}

function ClassRow({ name, detail, time, status, variant }) {
  return (
    <div
      className={
        "class-row" + (variant === "active" ? " class-row--active" : "")
      }
    >
      <div className="class-main">
        <span className="class-name">{name}</span>
        <span className="class-detail">{detail}</span>
      </div>
      <div className="class-meta">
        <span>{time}</span>
        <div className="class-chip">
          <span
            className={
              status === "Live now" ? "online" : status === "Office hours" ? "recording" : ""
            }
          />
          <span>{status}</span>
        </div>
      </div>
    </div>
  );
}

function Main({ courses, selectedLevel, onLevelChange }) {
  return (
    <main className="main">
      <section>
        <div className="section-title-row">
          <div>
            <h2 className="section-title">Upcoming cohorts</h2>
            <p className="section-subtitle">
              Select a level to see the most relevant classes.
            </p>
          </div>
          <select
            className="field-select"
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value)}
          >
            <option value="any">Any level</option>
            <option value="beginner">Beginner friendly</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section>
        <CtaCard />
      </section>
    </main>
  );
}

function CourseCard({ course }) {
  const levelLabel =
    course.level === "beginner"
      ? "Beginner"
      : course.level === "intermediate"
      ? "Intermediate"
      : "Advanced";

  const levelDotClass =
    course.level === "beginner"
      ? "level--beginner"
      : course.level === "intermediate"
      ? "level--intermediate"
      : "level--advanced";

  return (
    <article className="course-card">
      <div>
        <h3 className="course-name">{course.name}</h3>
        <div className="course-tags">
          {course.tags.map((tag) => (
            <span key={tag} className="badge-soft">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="course-meta">
        <div>
          <span>{course.duration}</span> · <strong>Starts {course.nextStart}</strong>
        </div>
        <div className="course-level">
          <span className={`level-dot ${levelDotClass}`} />
          <span>{levelLabel}</span>
        </div>
      </div>
    </article>
  );
}

function CtaCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Any track");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2600);
  }

  return (
    <aside className="cta-card">
      <div className="cta-badge-row">
        <div className="badge">
          <span className="badge-dot" />
          Reserve a seat
        </div>
        <span className="pill">
          <span></span> Next batch filling fast
        </span>
      </div>

      <h2 className="cta-title">Tell us where to send the syllabus.</h2>
      <p className="cta-subtitle">
        Share a few details and we&apos;ll email you a detailed curriculum and
        schedule within a few minutes.
      </p>

      <form className="cta-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label className="field-label">
            Full name <span>(required)</span>
          </label>
          <input
            className="field-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Lee"
            required
          />
        </div>

        <div className="field-group">
          <label className="field-label">
            Email address <span>(we never spam)</span>
          </label>
          <input
            className="field-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Primary interest</label>
            <select
              className="field-select"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            >
              <option>Any track</option>
              <option>Web development</option>
              <option>Data & Python</option>
              <option>Interview prep</option>
              <option>Design & UX</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label">Ideal start month</label>
            <input
              className="field-input"
              placeholder="e.g. January"
              maxLength={14}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          {submitted ? "Request received ✓" : "Email me the syllabus"}
        </button>

        <p className="cta-note">
          You&apos;ll also get a sample class recording and a short walkthrough
          of how we run live sessions.
        </p>
      </form>

      <div className="cta-footer">
        <span>
          <strong>No commitment.</strong> Join a free trial class before
          enrolling.
        </span>
        <span>Average response time &lt; 5 minutes.</span>
      </div>
    </aside>
  );
}

function Footer() {
  return (
    <footer className="app-footer">
      <span>© {new Date().getFullYear()} BrightPath Classes.</span>
      <span>
        <a href="#terms">Terms</a> · <a href="#privacy">Privacy</a>
      </span>
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);


