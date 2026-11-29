/* Static, browser-only interactions; no analytics, accounts or stored user data. */
const chineseCases = {
  longjingtai: {
    category: '专业实践', title: '珑璟台',
    description: '以一次亲自参与的具体决策为主线。燕山书苑可作为背景对照。',
    fields: [
      ['项目背景', '项目在哪里？当时处于什么阶段？有哪些实际限制？'],
      ['我的职责', '', '景观设计管理'],
      ['遇到的问题', '选一件图纸、现场、成本或协作中的具体事情。'],
      ['我的行动', '我作了什么判断？与谁协调？为什么这样处理？'],
      ['落地结果与反思', '实际发生了什么？哪些结果有记录可以核实？'],
      ['配图与资料', '总平面、现场前后照片、相关图纸；标注来源与个人贡献。']
    ]
  },
  kelvingrove: {
    category: '学术项目', title: 'Kelvingrove 乐台',
    description: '激光扫描与摄影测量建模。',
    fields: [
      ['项目目标', '采集和建模要解决什么问题？'],
      ['我的角色', '个人负责哪些采集、处理或比较步骤？'],
      ['方法与流程', '两种采集方法分别如何处理？'],
      ['成果比较', '比较标准、模型成果及局限是什么？'],
      ['配图与资料', '现场采集照片、流程图、两种方法的模型对照。']
    ]
  },
  dornoch: {
    category: '空间分析', title: 'South Dornoch',
    description: '使用地理信息系统分析景观变化。',
    fields: [
      ['分析问题', '关注什么变化？为什么选择这个范围？'],
      ['数据与时间', '找回数据来源、年份及空间范围。'],
      ['我的操作', '整理、处理和分析的具体步骤。'],
      ['发现与局限', '哪些结论由地图支持？还有哪些不确定之处？'],
      ['配图与资料', '不同时段的对照地图、图例、数据来源与原报告。']
    ]
  }
};

const englishCases = {
  longjingtai: {
    category: 'Professional practice',
    title: 'Longjingtai',
    description: 'A case study centred on a decision I took part in. Yanshan Shuyuan could provide a point of comparison.',
    fields: [
      ['Project background', 'Where was the project, what stage was it at and what were the constraints?'],
      ['My role', '', 'Landscape design management'],
      ['The issue', 'Identify one specific design, construction, cost or coordination issue.'],
      ['What I did', 'What did I decide, who did I work with and why?'],
      ['Outcome and reflection', 'What happened, and what can the project records verify?'],
      ['Images and records', 'Site plan, before-and-after photos or drawings, with sources and contributions credited.']
    ]
  },
  kelvingrove: {
    category: 'Academic project',
    title: 'Kelvingrove Bandstand',
    description: '3D modelling with laser scanning and photogrammetry.',
    fields: [
      ['Project aim', 'What did the survey and model need to show?'],
      ['My role', 'Which parts of data capture, processing or comparison did I work on?'],
      ['Methods', 'How was the data processed for each method?'],
      ['Results and comparison', 'What were the comparison criteria, results and limitations?'],
      ['Images and records', 'Field photographs, workflow diagrams and a side-by-side comparison of the models.']
    ]
  },
  dornoch: {
    category: 'Spatial analysis',
    title: 'South Dornoch',
    description: 'Using a geographic information system to analyse landscape change.',
    fields: [
      ['Question', 'What changes mattered, and why was this area chosen?'],
      ['Data and time periods', 'Identify the sources, dates and geographic extent.'],
      ['My work', 'Describe the steps for organising, processing and analysing the data.'],
      ['Findings and limitations', 'What do the maps support, and what remains uncertain?'],
      ['Images and records', 'Maps by time period, legends, sources and the original report.']
    ]
  }
};

const isEnglish = document.documentElement.lang === 'en';
const cases = isEnglish ? englishCases : chineseCases;
const languageLink = document.querySelector('.language-link');
const languagePage = languageLink.getAttribute('href');
const sections = new Set(['#home', '#about', '#experience', '#work-experience', '#academic-experience', '#tinghai', '#research', '#interests', '#contact']);

function updateLanguageLink() {
  const section = sections.has(location.hash) ? location.hash : '';
  languageLink.setAttribute('href', languagePage + section);
}

updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);

const dialog = document.querySelector('#case-dialog');
let lastTrigger;
document.querySelectorAll('[data-case]').forEach(button => {
  button.addEventListener('click', () => {
    const project = cases[button.dataset.case];
    lastTrigger = button;
    document.querySelector('#case-category').textContent = project.category;
    document.querySelector('#case-title').textContent = project.title;
    document.querySelector('#case-description').textContent = project.description;
    const container = document.querySelector('#case-fields');
    container.replaceChildren();
    project.fields.forEach(([title, prompt, value]) => {
      const field = document.createElement('section');
      field.className = 'case-field';
      const heading = document.createElement('h3');
      heading.textContent = title;
      field.append(heading);
      if (prompt) {
        const hint = document.createElement('p');
        hint.textContent = prompt;
        field.append(hint);
      }
      const content = document.createElement(value ? 'p' : 'div');
      content.className = value ? 'field-value' : 'field-blank';
      if (value) content.textContent = value;
      else content.setAttribute('aria-label', isEnglish ? `${title} to be added` : `${title}留空`);
      field.append(content);
      container.append(field);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => lastTrigger?.focus());
