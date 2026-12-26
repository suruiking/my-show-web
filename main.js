const projects = [
  {
    id: 'publish',
    name: '多平台发布工作台',
    tab: '发布台',
    label: '功能演示 · 45 秒',
    description: '一次上传，安排四个平台发布。\n在运营大屏对比播放、互动和涨粉。',
    story: '选好视频、封面和文案，勾选抖音、微信视频号、小红书和 B 站的账号。可以立即同步，也可以定时发布，逐个账号选择手动确认或自动提交。',
    detail: '发布后，在运营大屏采集数据，比较同一条视频在四个平台的播放量，查看互动率和近 7 天涨粉情况。图中为演示数据。'
  },
  {
    id: 'photo',
    name: '拾光',
    label: '6 月 14 日 · 海边',
    description: '自动把照片按日期整理成相册，\n随时翻回想念的那一天。',
    story: '选中旅行时拍的照片，拾光会读取拍摄日期，把同一天的片段放进一本相册。',
    detail: '打开 6 月 14 日，就能从当天的照片里翻到海边的灯塔。'
  },
  {
    id: 'note',
    name: '芽记',
    label: '灵感本 · 随手记',
    description: '随手写下刚冒出的点子，\n下次打开，接着想。',
    story: '散步时突然想到一个新点子？打开灵感本，直接写下脑海里的第一句话。',
    detail: '保存后，笔记会按日期排列。回到当天的记录，继续补充还没想完的细节。'
  },
  {
    id: 'timer',
    name: '松果',
    label: '专注 · 25 分钟',
    description: '留一段时间专心做一件事，\n结束时，提醒你歇一歇。',
    story: '挑出现在最想完成的一件事，给自己留出 25 分钟。开始后，屏幕上会显示剩余时间。',
    detail: '倒计时归零，松果会提醒你休息。起身走走，再决定下一段时间想做什么。'
  }
];

const select = selector => document.querySelector(selector);
const dialog = select('dialog');
const content = select('#content');
const choices = select('.choices');
let current;

function showProject(project) {
  current = project;
  for (const button of choices.children) {
    button.setAttribute('aria-pressed', button.dataset.id === project.id);
  }
  select('.cover img').src = 'assets/' + project.id + '.png';
  select('.caption').textContent = project.label;
  select('#play').setAttribute('aria-label', '播放' + project.name + '演示视频');
  select('h3').textContent = project.name;
  select('.info p').textContent = project.description;
}

for (const project of projects) {
  const button = document.createElement('button');
  button.dataset.id = project.id;
  const icon = new Image(36, 36);
  icon.src = 'assets/' + project.id + '-icon.png';
  icon.alt = '';
  button.append(icon, project.tab || project.name);
  button.onclick = () => showProject(project);
  choices.append(button);
}
showProject(projects[0]);

function openDialog(title, ...items) {
  select('#title').textContent = title;
  content.replaceChildren(...items);
  dialog.showModal();
  dialog.scrollTop = 0;
}

function paragraph(text) {
  const element = document.createElement('p');
  element.textContent = text;
  return element;
}

function publishArticle(){
  const article=document.createElement('div')
  article.className='publish-story'
  function section(label, title, body){
    const block=document.createElement('section')
    const h=document.createElement('h4')
    const num=document.createElement('span')
    num.textContent=label
    h.append(num,title)
    block.append(h,paragraph(body))
    article.append(block)
    return block
  }
  const compose=section('01','一次上传，安排四个平台发布',current.story)
  const board=section('02','发布后，在运营大屏看效果','这条视频在四个平台累计播放 12,840 次，获得 1,200 次互动。再看下方的粉丝趋势，就能知道近 7 天哪个平台涨粉最多。以下为演示数据。')
  // Each view uses the workbench capture at the same scale as its adjacent panels.
  function panel(parent,src,alt,full,x,y,w,h,cls){
    const box=document.createElement('div')
    box.className='story-panel '+cls
    box.style.aspectRatio=w+'/'+h
    const img=new Image()
    img.alt=alt
    img.src='assets/publish-'+src+'.png'
    img.style.width=100*full/w+'%'
    img.style.left=-100*x/w+'%'
    img.style.top=-100*y/h+'%'
    box.append(img)
    parent.append(box)
  }
  panel(compose,'editor','视频预览和多比例封面',740,115,44,381,279,'editor')
  panel(compose,'editor','勾选四个平台，定时 20:00 发布',740,496,44,233,279,'targets')
  panel(board,'board','作品监控，4 个平台均已发布，互动率 9.3%',699,109,112,351,172,'monitor')
  panel(board,'board','全平台粉丝总览，合计 8,640，近 7 天净增 186',699,460,112,229,172,'audience')
  function heading(text){
    const h=document.createElement('strong')
    h.textContent=text
    board.append(h)
  }
  heading('近 7 天 · 运营概览')
  const metrics=document.createElement('div')
  metrics.className='story-cards'
  board.append(metrics)
  const edges=[109,253,398,543,689]
  const names=['抖音','微信视频号','小红书','B 站']
  const values=['新增播放 12,840','净增粉丝 186','新增互动 1,200','发布作品 4 条']
  const fans=['3,650','2,180','1,760','1,050']
  heading('各平台粉丝数')
  const trends=document.createElement('div')
  trends.className='story-cards'
  board.append(trends)
  names.forEach((name,i)=>{
    const width=edges[i+1]-edges[i]
    panel(metrics,'board',values[i],699,edges[i],301,width,34,'metric')
    panel(trends,'board',name+'粉丝 '+fans[i],699,edges[i],354,width,109,'trend')
  })
  openDialog(current.name+' · 图文介绍',article)
}

function showArticle() {
  if (current.id === 'publish') return publishArticle()
  const image = new Image();
  image.src = 'assets/' + current.id + '-demo.png';
  image.alt = current.name + '操作示例';
  openDialog(current.name + ' · 图文介绍', paragraph(current.story), image, paragraph(current.detail));
}

function playVideo() {
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.autoplay = true;
  video.onerror = () => {
    const fallback = document.createElement('button');
    fallback.className = 'pixel';
    fallback.textContent = '查看图文介绍';
    fallback.onclick = showArticle;
    video.replaceWith(paragraph('视频暂时无法播放。'), fallback);
  };
  video.src = 'assets/' + current.id + '.mp4';
  openDialog(current.name + ' · 视频演示', video);
}

select('#play').onclick = select('#watch').onclick = playVideo;
select('#read').onclick = showArticle;
select('#about').onclick = () => openDialog('关于我',
  paragraph('嗨，我是小满，一名独立开发者。'),
  paragraph('我喜欢从日常的小事里找灵感。旅行回来整理照片，散步时记下想法，工作时给自己留出一段专注的时间。这些习惯慢慢变成了拾光、芽记和松果。')
);
select('#contact').onclick = () => openDialog('联系小满', paragraph('联系方式待补充。'));
select('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
};
dialog.onclose = () => {
  content.querySelector('video')?.pause();
  content.replaceChildren();
};
