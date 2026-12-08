const portfolioRoot = new URL('.', document.currentScript.src);
const dialog = document.querySelector('#education-dialog');
const category = document.querySelector('#timeline-category');
const title = document.querySelector('#timeline-title');
const timeline = document.querySelector('#timeline');
const previousButton = document.querySelector('#previous-section');
const nextButton = document.querySelector('#next-section');
let activeIndex = 0;

function appendImages(parent, images = []) {
  if (images.length === 0) return;

  const gallery = document.createElement('div');
  gallery.className = 'detail-gallery';
  images.forEach(({ src, alt, caption }) => {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = new URL(src, portfolioRoot).href;
    image.alt = alt;
    image.loading = 'lazy';
    figure.append(image);
    if (caption) {
      const label = document.createElement('figcaption');
      label.textContent = caption;
      figure.append(label);
    }
    gallery.append(figure);
  });
  parent.append(gallery);
}

function timelineEntry(entry) {
  const item = document.createElement('li');
  item.className = 'timeline-entry';
  item.innerHTML = `
    <p class="timeline-dates"></p>
    <div class="timeline-details">
      <h3></h3>
      <p class="timeline-role"></p>
      <p class="timeline-summary"></p>
    </div>`;
  item.querySelector('.timeline-dates').textContent = entry.dates;
  item.querySelector('h3').textContent = entry.title;
  item.querySelector('.timeline-role').textContent = entry.role;
  item.querySelector('.timeline-summary').textContent = entry.summary;
  appendImages(item.querySelector('.timeline-details'), entry.images);
  return item;
}

function showSection(index) {
  activeIndex = (index + sections.length) % sections.length;
  const section = sections[activeIndex];
  const previous = sections[(activeIndex + sections.length - 1) % sections.length];
  const next = sections[(activeIndex + 1) % sections.length];
  category.textContent = section.category;
  title.textContent = section.title;
  timeline.replaceChildren(...section.entries.map(timelineEntry));
  previousButton.textContent = `← ${previous.title}`;
  nextButton.textContent = `${next.title} →`;

  if (dialog.open) {
    title.focus({ preventScroll: true });
  } else {
    dialog.showModal();
  }
  dialog.scrollTop = 0;
}

if (dialog) {
  document.querySelectorAll('[data-section-select]').forEach((button) => {
    button.addEventListener('click', () => showSection(Number(button.dataset.sectionSelect)));
  });
  previousButton.addEventListener('click', () => showSection(activeIndex - 1));
  nextButton.addEventListener('click', () => showSection(activeIndex + 1));
}

function findProjectTimeline(projectTitle) {
  return sections[2].entries.find((entry) => entry.title === projectTitle);
}

function appendProjectImages(parent, key) {
  const project = caseDetails[key];
  appendImages(parent, project.images.map(([filename, alt, caption]) => ({
    src: `assets/projects/${key}/${filename}.webp`, alt, caption
  })));
  project.galleries?.forEach(({ title, images }) => {
    if (images.length === 0) return;
    const group = document.createElement('section');
    group.className = 'project-gallery';
    const heading = document.createElement('h3');
    heading.textContent = title;
    group.append(heading);
    appendImages(group, images);
    parent.append(group);
  });
}

const caseDialog = document.querySelector('.case-dialog');
const caseDate = document.querySelector('#case-date');
const caseTitle = document.querySelector('#case-title');
const caseRole = document.querySelector('#case-role');
const caseCopy = document.querySelector('#case-copy');

document.querySelectorAll('button[data-case]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.case;
    const details = caseDetails[key];
    const timelineRecord = findProjectTimeline(details.title);
    caseDate.textContent = timelineRecord?.dates ?? '';
    caseTitle.textContent = details.title;
    caseRole.textContent = details.role ?? timelineRecord?.role ?? '';
    caseCopy.replaceChildren(...details.paragraphs.map((paragraph) => {
      const element = document.createElement('p');
      element.textContent = paragraph;
      return element;
    }));
    appendProjectImages(caseCopy, key);
    caseDialog.querySelector('.case-full-link').href = new URL(`works/${key}/`, portfolioRoot).href;
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
  });
});

const contactDialog = document.querySelector('#contact-dialog');
const contactEmail = contactDialog.querySelector('.contact-email');
const copyEmailButton = contactDialog.querySelector('.contact-copy');
const copyEmailStatus = contactDialog.querySelector('#contact-copy-status');
document.querySelectorAll('[data-contact-trigger]').forEach((button) => {
  button.addEventListener('click', () => contactDialog.showModal());
});
copyEmailButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(contactEmail.textContent);
    copyEmailButton.textContent = '已复制';
    copyEmailStatus.textContent = '已复制邮箱地址';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(contactEmail);
    selection.removeAllRanges();
    selection.addRange(range);
    copyEmailButton.textContent = '已选中';
    copyEmailStatus.textContent = '已选中邮箱地址，请手动复制';
  }
});
contactDialog.addEventListener('close', () => {
  copyEmailButton.textContent = '复制';
  copyEmailStatus.textContent = '';
});

const wechatDialog = document.querySelector('#wechat-dialog');
const wechatStatus = wechatDialog.querySelector('.wechat-status');
if (window.wechatQrImage) {
  const qrImage = document.createElement('img');
  qrImage.className = 'wechat-qr';
  qrImage.alt = '扫描二维码，添加郑雨为微信好友';
  qrImage.loading = 'lazy';
  qrImage.addEventListener('load', () => { wechatStatus.hidden = true; });
  qrImage.addEventListener('error', () => {
    qrImage.hidden = true;
    wechatStatus.textContent = '暂时无法加载微信二维码。';
  });
  wechatStatus.textContent = '正在加载二维码…';
  qrImage.src = new URL(window.wechatQrImage, portfolioRoot).href;
  wechatDialog.append(qrImage);
}
document.querySelectorAll('[data-wechat-trigger]').forEach((button) => {
  button.addEventListener('click', () => wechatDialog.showModal());
});

const pageUrl = new URL(window.location.href);
const contactOption = pageUrl.searchParams.get('contact');
if (contactOption === 'open' || contactOption === 'wechat') {
  (contactOption === 'wechat' ? wechatDialog : contactDialog).showModal();
  pageUrl.searchParams.delete('contact');
  history.replaceState(null, '', pageUrl);
}

[dialog, caseDialog, contactDialog, wechatDialog].filter(Boolean).forEach((overlay) => {
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) overlay.close();
  });
});
