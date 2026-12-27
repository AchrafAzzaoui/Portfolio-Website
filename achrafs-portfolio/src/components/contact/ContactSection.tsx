export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto mt-section max-w-measure">
      <h2 className="text-section font-semibold">Contact</h2>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <a className="inline-link inline-flex min-h-target items-center" href="mailto:aa270@rice.edu">
            Email
          </a>
        </li>
        <li>
          <a
            className="inline-link inline-flex min-h-target items-center"
            href="https://github.com/AchrafAzzaoui"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            className="inline-link inline-flex min-h-target items-center"
            href="https://www.linkedin.com/in/achraf-azzaoui/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  );
}
