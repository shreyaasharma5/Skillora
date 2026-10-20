# Skillora

Project: Skillora — AI-Powered Career & Placement Platform

Build a modern, premium, and responsive landing page for Skillora, an AI-powered career guidance, skill learning, and placement preparation platform designed primarily for Indian college students, freshers, and tech learners.

Project Vision

Many students don't know which skills to learn, which career path to choose, what companies expect from freshers, or where to find relevant job openings. Skillora solves this problem by connecting career discovery, structured learning, job market insights, and placement preparation in one platform.

Tagline: “From Learning Skills to Landing Jobs.”

Core Features

AI Career Discovery: Help users explore career paths such as Software Developer, Data Analyst, QA Engineer, Cloud Engineer, and AI/ML Engineer based on their interests, skills, and goals.

Skill Learning Hub: Provide beginner-to-advanced roadmaps for Java, Python, HTML, CSS, JavaScript, SQL, DSA, aptitude, and other essential skills. Each skill page includes curated YouTube playlists, learning resources, practice exercises, projects, assessments, and related career opportunities.

Live Job Market Intelligence: Show tracked job openings by skill, role, company, and location, along with hiring trends, fresher-friendly opportunities, and last-updated timestamps. Use verified data rather than fabricated live statistics.

Company Hiring Tracker: Display current job vacancies, internships, eligibility criteria, graduation batches, required skills, deadlines, and official application links. Include personalized job alerts and saved jobs.

Placement Preparation Dashboard: Track aptitude progress, DSA questions solved, SQL practice, mock-test scores, core CS subjects, interview preparation, and overall readiness.

AI Skill Gap Analysis: Compare a learner's existing skills with the requirements of a target role and recommend specific skills or topics to improve.

Job Eligibility Engine: Compare a student's profile with job requirements and explain whether they are eligible, potentially eligible, or missing mandatory requirements.

Mock Tests & Certificates: Provide timed skill assessments, performance reports, improvement suggestions, verifiable platform-issued certificates, and LinkedIn sharing options.

Personalized Learning Planner: Generate daily or weekly study plans according to the learner's target role, available time, and assessment results.

Resume, Projects & Interview Studio: Help learners improve their resumes, build portfolio projects, prepare for technical interviews, and track job applications.

Innovative Features

Career Path Simulator to compare different career options.

Hiring Trend Radar to identify frequently requested skills in tracked job listings.

AI Mock Interviewer for technical and HR interview practice.

Job Application Tracker with Saved, Applied, Assessment, Interview, and Offer stages.

Verified Skill Passport showcasing assessment results, certificates, and completed projects.

Landing Page Structure

Create the following sections:

Navbar: Skillora logo, Home, Explore Careers, Skills, Jobs, Placement Prep, Sign In, and a prominent “Get Started Free” button.

Hero Section: A bold headline: “Stop Guessing. Start Building Your Career.” Add supporting text explaining that students can discover the right skills, explore real hiring opportunities, and prepare for placements in one place. Include “Explore Career Paths” and “Start Your Journey” CTA buttons.

Interactive Career Discovery: Visually appealing cards for Software Development, Data Analytics, QA Engineering, Cloud Computing, AI/ML, and other career paths.

Explore Skills: Modern cards for Java, Python, JavaScript, SQL, DSA, Aptitude, and Web Development. Each card should display a short description, difficulty level, and relevant career paths.

Job Market Intelligence: A dashboard-style preview featuring job listings, hiring trends, popular skills, company hiring activity, and fresher opportunities. Clearly label any sample data as illustrative.

Placement Readiness Dashboard: Show an attractive preview of DSA progress, aptitude accuracy, SQL practice, mock-test performance, and skill gap indicators.

How It Works: Discover Your Career → Learn the Skills → Practice & Assess → Find Eligible Jobs → Get Placement Ready.

AI Career Assistant: A visually engaging section explaining personalized career recommendations and skill gap analysis.

Company Hiring Feed: Preview job cards with company name, role, graduation batch, required skills, eligibility, deadline, and official application link. Do not invent real vacancies.

Final CTA: “Your Career Starts With One Step.” Include a clear “Get Started Free” button.

Footer: About, Explore Careers, Learning Resources, Jobs, Privacy Policy, Terms, and Contact.

Design Direction

Use a premium, modern SaaS aesthetic inspired by Linear, Vercel, and contemporary AI productivity dashboards. Use a deep navy or near-black background, subtle blue and violet accents, clean typography, spacious layouts, refined gradients, soft borders, and polished micro-interactions. Maintain strong readability and avoid excessive animations, clutter, or generic stock-photo-heavy sections.

Use Lucide icons, responsive cards, tasteful charts, subtle hover effects, and a fully responsive layout for desktop, tablet, and mobile.

The landing page should feel like a real technology product rather than a generic educational website. Prioritize a clear visual hierarchy, strong messaging, polished UI, and conversion-focused calls to action.

Important Implementation Notes

Focus on creating the landing page and frontend UI first.

Use realistic sample content only for previews and label mock job-market data clearly.

Do not claim that job listings, AI recommendations, authentication, certificates, or live analytics are functional until their backend integrations exist.

Keep the code modular and reusable so authentication, user dashboards, job feeds, learning resources, assessments, and AI services can be integrated later.

The primary goal is to communicate Skillora's complete value proposition clearly and encourage students to sign up.


## Authentication and learner profiles

See [SETUP.md](./SETUP.md) for configuring Supabase email verification, Google OAuth, and the learner profile database. Run the SQL in `supabase/schema.sql` before using authentication.
