/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import cvPdf from './Lucas CV.pdf';
import cartesianHusserlianPdf from './On Cartesian and Husserlian Methods for First Philosophy.pdf';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-figtree bg-[#f6f4ef] min-h-screen flex flex-col m-0 p-0">
      <header className="bg-[#ee9a40] text-black p-4 text-center border-b border-black font-lora">
        <h1 className="text-3xl font-medium m-0">Lucas Firas Kayssi</h1>
      </header>
      <nav className="bg-[#9ea696] p-2 text-center border-b border-black font-avenir">
        <NavLink to="/about" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>About</NavLink>
        <NavLink to="/research" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>Research</NavLink>
        <NavLink to="/teaching" className={({ isActive }) => `mx-4 no-underline hover:underline ${isActive ? 'text-white' : 'text-black'}`}>Teaching</NavLink>
      </nav>
      <main className="flex-grow p-8 text-[17px]">
        {children}
      </main>
    </div>
  );
}

function About() {
  return (
    <div className="flex justify-between items-start">
      <div className="w-[60%] pr-8">
        <h2 className="text-2xl font-medium mb-4 font-avenir">About me</h2>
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
        <p className="leading-relaxed mb-2 text-[19px]">
          <a href="mailto:lfkayssi@yorku.ca" className="text-blue-600 hover:underline">lfkayssi@yorku.ca</a>
        </p>
        <p className="leading-relaxed text-[19px]">
          <a 
            href={cvPdf} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            CV
          </a> (opens in new tab)
        </p>
      </div>
    </div>
  );
}

function Research() {
  const articles = [
    {
      title: 'A Safe AGI Would Only Think About, Not Change, Its Values',
      url: 'https://philpapers.org/rec/KAYASA',
      year: '2026',
      journal: 'Canadian Journal of Practical Philosophy',
    },
    {
      title: 'Imposing vs. Finding Unity',
      url: 'https://philpapers.org/rec/RICIVF',
      year: '2025',
      coauthors:
        'Andrew Richmond, Jonathan G. Bowen, Kardelen Küçük, Varun Ravikumar, M. Yunus Şahin, and Michael L. Anderson',
      journal: 'Cognitive Neuroscience',
    },
  ];

  const otherWork = [
    {
      title: 'On Cartesian and Husserlian Methods for First Philosophy',
      url: cartesianHusserlianPdf,
      note: '(opens in new tab)',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <section>
        <h2 className="text-2xl font-medium mb-4 text-center font-avenir">Research Interests</h2>
        <p className="leading-relaxed text-neutral-800">
          I'm generally interested in the philosophy of mind. Specifically, problems relating to other minds and social cognition. For my dissertation, I'm investigating whether there are any conditions under which other minds could be said to be perceived rather than inferred, which is the mainstream view.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-medium mb-4 text-center font-avenir">Publications</h2>
        <ul className="divide-y divide-neutral-300/75">
          {articles.map((article) => (
            <li key={article.url} className="py-5 first:pt-0 last:pb-0 leading-snug">
              <div className="flex items-baseline justify-between gap-6">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-lora text-lg font-medium text-blue-700 hover:text-blue-900 hover:underline"
                >
                  {article.title}
                </a>
                <span className="shrink-0 text-[16px] text-neutral-600 tabular-nums">
                  {article.year}
                </span>
              </div>
              {article.coauthors && (
                <p className="text-[15px] text-neutral-700 mt-1">
                  With {article.coauthors}
                </p>
              )}
              <p className="text-[17px] text-neutral-700 mt-1">
                <em className="italic">{article.journal}</em>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-medium mb-4 text-center font-avenir">Other Work</h2>
        <ul className="divide-y divide-neutral-300/75">
          {otherWork.map((work) => (
            <li key={work.url} className="py-5 first:pt-0 last:pb-0 leading-snug">
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-lora text-lg font-medium text-blue-700 hover:text-blue-900 hover:underline"
              >
                {work.title}
              </a>
              {work.note && (
                <>
                  {' '}
                  <span className="text-lg text-neutral-700">{work.note}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Teaching() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-medium mb-6 text-center font-avenir">Teaching Assistantships</h2>
      <ul className="list-disc pl-6 space-y-3 text-[19px] leading-relaxed">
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
