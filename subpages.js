const resumeSections = document.querySelector('#resume-sections');

if (resumeSections) {
  const resumeSectionIds = ['education', 'employment', 'activities'];
  sections.forEach((section, index) => {
    const area = document.createElement('section');
    area.id = resumeSectionIds[index];
    area.className = 'resume-section';
    const heading = document.createElement('h2');
    heading.id = `${area.id}-title`;
    heading.textContent = section.title;
    area.setAttribute('aria-labelledby', heading.id);
    const entries = document.createElement('ol');
    entries.className = 'timeline resume-entries';
    entries.setAttribute('role', 'list');
    entries.append(...section.entries.map(timelineEntry));
    area.append(heading, entries);
    resumeSections.append(area);
  });
}

const projectKey = document.body.dataset.projectPage;

if (projectKey) {
  const project = caseDetails[projectKey];
  const record = findProjectTimeline(project.title);
  document.querySelector('#project-page-role').textContent = [record?.dates, project.role ?? record?.role].filter(Boolean).join(' · ');

  const content = document.querySelector('#project-page-copy');
  project.paragraphs.forEach((paragraph) => {
    const text = document.createElement('p');
    text.textContent = paragraph;
    content.append(text);
  });
  appendProjectImages(content, projectKey);
}
