/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import cvPdf from './Lucas CV.pdf';
import cartesianHusserlianPdf from './On Cartesian and Husserlian Methods for First Philosophy.pdf';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-lora min-h-screen flex flex-col m-0 p-0">
      <header className="bg-[#ee9a40] text-black p-4 text-center border-b border-black font-avenir">
        <h1 className="text-3xl font-bold m-0">Lucas Firas Kayssi</h1>
      </header>
      <nav className="bg-[#9ea696] p-2 text-center border-b border-black font-avenir">
        <NavLink to="/about" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>About</NavLink>
        <NavLink to="/research" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>Research</NavLink>
        <NavLink to="/teaching" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>Teaching</NavLink>
      </nav>
      <main className="flex-grow p-8">
        {children}
      </main>
    </div>
  );
}

function About() {
  return (
    <div className="flex justify-between items-start">
      <div className="w-[60%] pr-8">
        <h2 className="text-2xl font-bold mb-4">About</h2>
        <p className="leading-relaxed mb-4">
          I am a Ph.D. candidate in Philosophy at York University in Toronto. I hold a Master's in Philosophy from McMaster University and a double major in Economics and Philosophy from Western University.
        </p>
        <p className="leading-relaxed mb-4">
          My interests are in the philosophy of mind most generally. I've done work in social cognition, phenomenology, and AI value alignment and I retain an ongoing interest in consciousness studies.
        </p>
        <p className="leading-relaxed mb-4">
          I've previously worked at The/La Collaborative, a non-profit think tank focused on promoting the impact of social sciences, humanities, and arts education on social innovation.
        </p>
        <p className="leading-relaxed">
          Outside of my work, I enjoy spending time with friends and family, exercising, leather crafting, playing video games, and my guitars.
        </p>
      </div>
      <div className="w-[35%] text-right self-start flex flex-col items-end">
        <img 
          src="https://raw.githubusercontent.com/phiras01/firaskayssi.com/main/fk-logo.jpg" 
          alt="Lucas Firas Kayssi Logo" 
          className="w-[533px] max-w-full h-auto rounded-lg mb-4"
          referrerPolicy="no-referrer"
        />
        <p className="leading-relaxed mb-2 text-lg">
          Email: <a href="mailto:lfkayssi@yorku.ca" className="text-blue-600 hover:underline">lfkayssi@yorku.ca</a>
        </p>
        <p className="leading-relaxed text-lg">
          <a 
            href={cvPdf} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Here
          </a> is my CV (opens in new tab).
        </p>
      </div>
    </div>
  );
}

function Research() {
  const articles = [
    {
      title: 'Imposing vs. Finding Unity',
      url: 'https://philpapers.org/rec/RICIVF',
      coauthors:
        'Andrew Richmond, Jonathan G. Bowen, Kardelen Küçük, Varun Ravikumar, M. Yunus Şahin, and Michael L. Anderson',
      journal: 'Cognitive Neuroscience',
    },
    {
      title: 'A Safe AGI Would Only Think About, Not Change, Its Values',
      url: 'https://philpapers.org/rec/KAYASA',
      journal: 'Canadian Journal of Practical Philosophy',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <section>
        <h2 className="text-2xl font-bold mb-4 text-center">Publications</h2>
        <ul className="space-y-5 border-t border-neutral-300 pt-5">
          {articles.map((article) => (
            <li key={article.url} className="leading-snug">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-lg font-medium text-blue-700 hover:text-blue-900 hover:underline"
              >
                {article.title}
              </a>
              {article.coauthors && (
                <p className="text-sm text-neutral-700 mt-0.5">
                  (with {article.coauthors})
                </p>
              )}
              <p className="text-base text-neutral-700 mt-0.5">
                <em className="italic">{article.journal}</em>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4 text-center">Other Work</h2>
        <ul className="space-y-5 border-t border-neutral-300 pt-5">
          <li className="leading-snug">
            <a
              href={cartesianHusserlianPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-blue-700 hover:text-blue-900 hover:underline"
            >
              On Cartesian and Husserlian Methods for First Philosophy
            </a>{' '}
            <span className="text-lg text-neutral-700">
              (opens in new tab)
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}

function Teaching() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Teaching Assistantships</h2>
      <ul className="list-disc pl-6 space-y-3 text-lg leading-relaxed">
        <li><strong>2CT3 Critical Thinking</strong> (philosophy department), Fall 2023</li>
        <li><strong>1BB3 Argumentation</strong> (philosophy department), Winter 2024</li>
        <li><strong>1F03 Meaning in Life</strong> (philosophy department), Fall 2024</li>
        <li><strong>1E03 Philosophical Questions</strong> (philosophy department), Winter 2025</li>
        <li><strong>PHIL1000 Intro to Philosophy</strong> (philosophy department), AY 2025–26</li>
        <li><strong>MODR 1730 Reasoning About Social Issues</strong> (philosophy department), Summer 2026</li>
        <li><strong>MODR 1730C Reasoning About Social Issues</strong> (philosophy department), AY 2026–27</li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/about" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="*" element={<Navigate to="/about" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
