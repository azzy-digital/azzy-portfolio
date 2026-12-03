"use client";
 import Image from "next/image"; export default function Home() {
return (
<main className="min-h-screen bg-[#080F1F] text-white">

  {/* Navigation */}
  <nav className="flex flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
  <a href="#" className="text-2xl font-bold text-white">
    Azzy <span className="text-blue-400">Digital.</span>
  </a>

  <div className="flex flex-wrap items-center gap-5 text-sm text-gray-300">
    <a href="#about" className="transition hover:text-blue-400">
      About
    </a>

    <a href="#skills" className="transition hover:text-blue-400">
      Skills
    </a>

    <a href="#projects" className="transition hover:text-blue-400">
      Projects
    </a>

    <a href="#contact" className="transition hover:text-blue-400">
      Contact
    </a>

    <a
      href="https://www.linkedin.com/in/azeezah-aliyu-896689362"
      target="_blank"
      rel="noopener noreferrer"
      className="transition hover:text-blue-400"
    >
      LinkedIn
    </a>

    <a
      href="https://x.com/azzy_digital"
      target="_blank"
      rel="noopener noreferrer"
      className="transition hover:text-blue-400"
    >
      X
    </a>

    <a
      href="https://github.com/azzy-digital"
      target="_blank"
      rel="noopener noreferrer"
      className="transition hover:text-blue-400"
    >
      GitHub
    </a>
  </div>
<button
  className="rounded-full border border-blue-400/40 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-500/10"
>
</button>
</nav>

  {/* Hero Section */}
  <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

    <p className="mb-4 text-blue-400">
      Hello, I'm
    </p>

    <h2 className="text-5xl font-bold md:text-7xl">
      Azeezah
      <span className="text-blue-400">.</span>
    </h2>

    <h3 className="mt-5 text-xl text-gray-300 md:text-2xl">
      Aspiring Blockchain Developer
    </h3>

    <p className="mt-6 max-w-xl leading-8 text-gray-400">
      I'm passionate about blockchain technology and building
      meaningful solutions with Solidity and Web3.
      Currently learning, building, and growing one project at a time.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">
      <a
        href="#projects"
        className="rounded-lg bg-blue-600 px-7 py-3 font-medium transition hover:bg-blue-500"
      >
        View Projects
      </a>

      <a
        href="#contact"
        className="rounded-lg border border-blue-400 px-7 py-3 font-medium transition hover:bg-blue-400 hover:text-[#080F1F]"
      >
        Contact Me
      </a>
      <a
  href="/Azeezah_Aliyu_Blockchain_Developer_CV.pdf"
  download
  className="rounded-lg bg-blue-500 px-7 py-3 font-medium text-white transition hover:bg-blue-600"
>
  Download My CV
</a>
    </div>

  </section>
{/* About Section */}
      <section
        id="about"
        className="bg-[#0B1428] px-6 py-24 md:px-12"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

          {/* About Text */}
          <div>
            <p className="mb-3 font-medium uppercase tracking-[0.3em] text-blue-400">
              Get to know me
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              About <span className="text-blue-400">Me.</span>
            </h2>

            <p className="mb-5 leading-8 text-gray-300">
              I'm Azeezah, an aspiring Blockchain Developer passionate
              about building meaningful solutions through technology.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              My journey into tech has been driven by curiosity,
              continuous learning, and a desire to understand how
              emerging technologies can solve real-world problems.
            </p>

            <p className="leading-8 text-gray-400">
              Currently, I'm focused on Solidity, smart contract
              development, and the Ethereum ecosystem. I enjoy
              learning by building projects and challenging myself
              to grow as a developer.
            </p>

            <div className="mt-8">
              <p className="text-blue-400">
                Currently exploring: Solidity | Foundry | Web3
              </p>
            </div>
          </div>

          {/* Profile Photograph */}
          <div className="flex justify-center">
            <div className="rounded-2xl border border-blue-500/40 p-3 shadow-[0_0_50px_rgba(37,99,235,0.15)]">
              <Image
                src="/azzy-profile.jpeg"
                alt="Portrait of Azeezah"
                width={420}
                height={520}
                className="h-[420px] w-[320px] rounded-xl object-cover"
              />
            </div>
          </div>

        </div>
      </section>

{/* Technical Skills Section */}
<section
  id="skills"
  className="bg-[#080F1F] px-6 py-24 md:px-12"
>
  <div className="mx-auto max-w-6xl">
    <div className="mb-14 text-center">
      <p className="mb-3 font-medium uppercase tracking-[0.3em] text-blue-400">
        What I work with
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        Technical <span className="text-blue-400">Skills.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
        Technologies and tools I'm exploring and using as I grow
        in blockchain and Web3 development.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { name: "Solidity", detail: "Smart contract programming" },
        { name: "Foundry", detail: "Smart contract testing and deployment" },
        { name: "Ethereum", detail: "Blockchain ecosystem" },
        { name: "JavaScript", detail: "Programming fundamentals" },
        { name: "React & Next.js", detail: "Frontend development" },
        { name: "Git & GitHub", detail: "Version control and collaboration" },
      ].map((skill) => (
        <div
          key={skill.name}
          className="rounded-2xl border border-blue-500/20 bg-[#0B1428] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(37,99,235,0.12)]"
        >
          <h3 className="mb-3 text-xl font-semibold text-white">
            {skill.name}
          </h3>

          <p className="text-sm leading-6 text-gray-400">
            {skill.detail}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
{/* Projects Section */}
<section
  id="projects"
  className="bg-[#0B1428] px-6 py-24 md:px-12"
>
  <div className="mx-auto max-w-6xl">
    <div className="mb-14 text-center">
      <p className="mb-3 font-medium uppercase tracking-[0.3em] text-blue-400">
        What I've built
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        Featured <span className="text-blue-400">Projects.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
        A collection of projects I've worked on while exploring
        blockchain technology and Web3 development.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {[
        {
          name: "Azzy Token",
          category: "ERC-20 Token",
          link: "https://github.com/azzy-digital/azzy-token",
          description:
            "A custom Ethereum token built with Solidity, featuring token transfers, burning, pausing, and ownership controls.",
          technologies: ["Solidity", "OpenZeppelin", "Remix"],
        },
        {
          name: "Azzy NFT",
          category: "NFT Smart Contract",
          link: "https://github.com/azzy-digital/azzynft",
          description:
            "An ERC-721 NFT project exploring NFT creation, deployment, and minting on the Ethereum Sepolia testnet.",
          technologies: ["Solidity", "ERC-721", "Sepolia"],
        },
        {
          name: "Mini DeFi Vault",
          category: "Decentralized Finance",
          link: "https://github.com/azzy-digital/mini-defi-vault",
          description:
            "A DeFi application that allows users to connect their wallets and interact with smart contract deposit and withdrawal functions.",
          technologies: ["Solidity", "Next.js", "MetaMask"],
        },
      ].map((project) => (
        <a
  key={project.name}
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
  className="group block rounded-2xl border border-blue-500/20 bg-[#080F1F] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(37,99,235,0.12)]"
> 
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-blue-400">
            {project.category}
          </p>

          <h3 className="mb-4 text-2xl font-bold text-white">
            {project.name}
          </h3>

          <p className="mb-6 min-h-24 leading-7 text-gray-400">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </a>
      ))}
    </div>
  </div>
</section>
{/* Certifications Section */}
<section
  id="certifications"
  className="bg-[#0B1428] px-6 py-20 md:px-12"
>
  <div className="mx-auto max-w-5xl">
    <div className="mb-12 text-center">
      <p className="mb-3 font-medium uppercase tracking-[0.3em] text-blue-400">
        Learning & Growth
      </p>

      <h2 className="text-4xl font-bold">
        Certifications <span className="text-blue-400">& Learning.</span>
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-blue-500/20 bg-[#080F1F] p-7">
        <p className="mb-3 text-sm text-blue-400">
          Completed
        </p>
        <h3 className="mb-3 text-xl font-semibold text-white">
          Introductory Technology Certificate
        </h3>
        <p className="leading-7 text-gray-400">
          Foundational training across different areas of technology,
          including web development, data analytics, digital marketing, cybersecurity and AI.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-blue-500/40 bg-[#080F1F] p-7">
        <p className="mb-3 text-sm text-blue-400">
          Coming Soon
        </p>
        <h3 className="mb-3 text-xl font-semibold text-white">
          Blockchain Development
        </h3>
        <p className="leading-7 text-gray-400">
          Currently advancing my knowledge of blockchain development,
          Solidity and smart contract engineering.
        </p>
      </div>
    </div>
  </div>
</section>
{/* Contact Section */}
<section
  id="contact"
  className="bg-[#080F1F] px-6 py-24 md:px-12"
>
  <div className="mx-auto max-w-4xl text-center">
    <p className="mb-3 font-medium uppercase tracking-[0.3em] text-blue-400">
      Let's connect
    </p>

    <h2 className="text-4xl font-bold md:text-5xl">
      Have a project in <span className="text-blue-400">mind?</span>
    </h2>

    <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
      I'm open to exciting opportunities, collaborations,
      and conversations around blockchain technology and Web3.
      Let's build something meaningful together.
    </p>

    <a
      href="mailto:azzydigital1@gmail.com"
      className="mt-9 inline-block rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
    >
      Get In Touch
    </a>

    <p className="mt-6 text-gray-400">
      azzydigital1@gmail.com
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-7 text-sm text-gray-400">
      <a href="https://www.linkedin.com/in/azeezah-aliyu-896689362" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-400">
        LinkedIn
      </a>

      <a href="https://x.com/azzy_digital" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-400">
        X
      </a>

      <a href="https://github.com/azzy-digital" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-400">
        GitHub
      </a>
    </div>
  </div>
</section>
{/* Footer */}
<footer className="border-t border-blue-500/20 bg-[#080F1F] px-6 py-8">
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row">
    <p className="text-lg font-bold text-white">
      Azzy Digital<span className="text-blue-400">.</span>
    </p>

    <p className="text-sm text-gray-500">
      © 2026 Azzy Digital. Built with curiosity and a love for Web3.
    </p>

    <p className="text-sm text-gray-400">
      Solidity • Ethereum • Web3
    </p>
  </div>
</footer>
</main>

);
}