import React, { useMemo, useState } from 'react'
import { BookOpen, GraduationCap, Languages, Menu, Search, PlayCircle, CheckCircle2, Trophy, ArrowRight, X, Globe2, Sparkles } from 'lucide-react'

const translations = {
  kk: {
    tagline: 'Білім бәріне қолжетімді',
    navCourses: 'Бағыттар', navAbout: 'Платформа туралы', navProgress: 'Менің оқуым',
    heroTag: 'Жаңа мүмкіндіктерге жол аш',
    heroTitle: 'Біліміңді бүгіннен бастап дамыт',
    heroText: 'ҰБТ, IELTS, SAT және тіл үйренуге арналған сабақтар мен жаттығулар бір платформада.',
    explore: 'Бағыттарды көру', start: 'Оқуды бастау',
    tracks: 'Оқу бағыттары', tracksText: 'Мақсатыңа сай бағытты таңда.',
    search: 'Бағытты іздеу...', all: 'Барлығы', lessons: 'сабақ', open: 'Ашу',
    progress: 'Менің оқуым', completed: 'аяқталған сабақ', noResults: 'Ештеңе табылмады.',
    about: 'BILIM.ALL туралы', aboutText: 'Оқуды жоспарлауға, сабақтарды қарауға және өз прогресіңді бақылауға көмектесетін оқу платформасы.',
    footer: 'Білім — болашаққа салынған инвестиция.',
    lessonList: 'Сабақтар', markDone: 'Сабақты аяқтадым', done: 'Аяқталды', close: 'Жабу',
    video: 'Видео сабақтарды іздеу', quiz: 'Өзіңді тексер', quizQ: 'Қазақстанның астанасы қай қала?',
    answer: 'Дұрыс жауап', correct: 'Дұрыс!', wrong: 'Қайта байқап көр.'
  },
  ru: {
    tagline: 'Образование доступно каждому',
    navCourses: 'Направления', navAbout: 'О платформе', navProgress: 'Мой прогресс',
    heroTag: 'Открой путь к новым возможностям',
    heroTitle: 'Развивай знания уже сегодня',
    heroText: 'Подготовка к ЕНТ, IELTS, SAT и изучение языков на одной платформе.',
    explore: 'Смотреть направления', start: 'Начать обучение',
    tracks: 'Направления обучения', tracksText: 'Выбери направление под свою цель.',
    search: 'Поиск направления...', all: 'Все', lessons: 'уроков', open: 'Открыть',
    progress: 'Мой прогресс', completed: 'завершённых уроков', noResults: 'Ничего не найдено.',
    about: 'О BILIM.ALL', aboutText: 'Платформа помогает планировать обучение, открывать уроки и отслеживать свой прогресс.',
    footer: 'Знания — инвестиция в будущее.',
    lessonList: 'Уроки', markDone: 'Отметить урок завершённым', done: 'Завершено', close: 'Закрыть',
    video: 'Найти видеоуроки', quiz: 'Проверь себя', quizQ: 'Какой город является столицей Казахстана?',
    answer: 'Правильный ответ', correct: 'Верно!', wrong: 'Попробуй ещё раз.'
  },
  en: {
    tagline: 'Education for everyone',
    navCourses: 'Courses', navAbout: 'About', navProgress: 'My progress',
    heroTag: 'Open the door to new opportunities',
    heroTitle: 'Grow your knowledge starting today',
    heroText: 'Prepare for UNT, IELTS, SAT and learn languages in one place.',
    explore: 'Explore courses', start: 'Start learning',
    tracks: 'Learning paths', tracksText: 'Choose a path that matches your goal.',
    search: 'Search courses...', all: 'All', lessons: 'lessons', open: 'Open',
    progress: 'My progress', completed: 'lessons completed', noResults: 'No results found.',
    about: 'About BILIM.ALL', aboutText: 'A learning platform to plan your studies, open lessons and track your progress.',
    footer: 'Knowledge is an investment in the future.',
    lessonList: 'Lessons', markDone: 'Mark lesson complete', done: 'Completed', close: 'Close',
    video: 'Find video lessons', quiz: 'Quick check', quizQ: 'What is the capital of Kazakhstan?',
    answer: 'Correct answer', correct: 'Correct!', wrong: 'Try again.'
  }
}

const courses = [
  {id:'unt-math-phys',cat:'ҰБТ / ЕНТ',name:'Математика + Физика',desc:'Инженерия, IT және техникалық мамандықтарға дайындық.',lessons:['Алгебра негіздері','Теңдеулер мен теңсіздіктер','Механикаға кіріспе','Электр құбылыстары']},
  {id:'unt-math-info',cat:'ҰБТ / ЕНТ',name:'Математика + Информатика',desc:'Бағдарламалау және цифрлық мамандықтарға дайындық.',lessons:['Логика негіздері','Алгоритмдер','Python кіріспе','Деректер және кестелер']},
  {id:'unt-bio-chem',cat:'ҰБТ / ЕНТ',name:'Биология + Химия',desc:'Медицина және жаратылыстану бағыттары.',lessons:['Жасуша құрылысы','Адам анатомиясы','Химиялық байланыс','Органикалық химия']},
  {id:'unt-geo-math',cat:'ҰБТ / ЕНТ',name:'География + Математика',desc:'Экономика, логистика және география бағыттары.',lessons:['Картография','Халық географиясы','Статистика негіздері','Ықтималдық']},
  {id:'unt-world-geo',cat:'ҰБТ / ЕНТ',name:'Дүниежүзі тарихы + География',desc:'Тарихи және әлеуметтік бағыттарға дайындық.',lessons:['Ежелгі өркениеттер','Орта ғасырлар','Аймақтар географиясы','Әлемдік үдерістер']},
  {id:'unt-lang-hist',cat:'ҰБТ / ЕНТ',name:'Қазақ тілі + Қазақ әдебиеті',desc:'Тіл, әдебиет және гуманитарлық бағыттар.',lessons:['Фонетика','Морфология','Әдебиет теориясы','Шығарма талдау']},
  {id:'sat',cat:'SAT',name:'SAT Preparation',desc:'Math, Reading and Writing бөлімдеріне дайындық.',lessons:['SAT Math foundations','Linear equations','Reading strategies','Writing and grammar']},
  {id:'ielts',cat:'IELTS',name:'IELTS Preparation',desc:'Listening, Reading, Writing және Speaking.',lessons:['IELTS Listening basics','Reading techniques','Writing Task 1','Speaking practice']},
  {id:'english',cat:'Тілдер / Languages',name:'Ағылшын тілі / English',desc:'Beginner деңгейінен бастап ағылшын тілін үйрен.',lessons:['Vocabulary basics','Present Simple','Everyday speaking','Listening practice']},
  {id:'kazakh',cat:'Тілдер / Languages',name:'Қазақ тілі',desc:'Қазақ тілін сауатты меңгеруге арналған сабақтар.',lessons:['Әліпби және дыбыстар','Сөз таптары','Сөйлем құрылысы','Сөйлеу практикасы']},
  {id:'russian',cat:'Тілдер / Languages',name:'Русский язык',desc:'Грамматика, сөздік қор және сөйлеу дағдылары.',lessons:['Алфавит и произношение','Части речи','Построение предложений','Разговорная практика']}
]

export default function App() {
  const [lang,setLang] = useState('kk')
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('all')
  const [active,setActive] = useState(null)
  const [done,setDone] = useState(() => JSON.parse(localStorage.getItem('bilim-all-done') || '[]'))
  const [answer,setAnswer] = useState('')
  const t = translations[lang]
  const categories = ['all', ...new Set(courses.map(c=>c.cat))]
  const filtered = useMemo(()=>courses.filter(c=>(category==='all'||c.cat===category) && (c.name+' '+c.desc+' '+c.cat).toLowerCase().includes(query.toLowerCase())),[query,category])
  const completed = done.length
  const toggleDone = (key) => {
    const next = done.includes(key) ? done.filter(x=>x!==key) : [...done,key]
    setDone(next); localStorage.setItem('bilim-all-done',JSON.stringify(next))
  }
  const videoUrl = (lesson, course) => `https://www.youtube.com/results?search_query=${encodeURIComponent(course+' '+lesson+' lesson')}`

  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">B</span><span>BILIM<span className="dot">.</span>ALL</span></a>
      <nav><a href="#courses">{t.navCourses}</a><a href="#about">{t.navAbout}</a><a href="#progress">{t.navProgress}</a></nav>
      <div className="lang"><Languages size={17}/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language"><option value="kk">ҚАЗ</option><option value="ru">РУС</option><option value="en">ENG</option></select></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={15}/>{t.heroTag}</div>
          <h1>{t.heroTitle}</h1><p>{t.heroText}</p>
          <div className="hero-actions"><a className="primary" href="#courses">{t.explore}<ArrowRight size={18}/></a><a className="secondary" href="#progress">{t.start}</a></div>
          <div className="hero-stats"><span><strong>11+</strong> learning paths</span><span><strong>3</strong> languages</span><span><strong>24/7</strong> learning</span></div>
        </div>
        <div className="hero-art"><div className="orb orb1"></div><div className="orb orb2"></div><div className="study-card"><div className="study-icon"><GraduationCap size={34}/></div><small>BILIM.ALL ACADEMY</small><h3>Learn. Practice. Grow.</h3><div className="progress-line"><i/></div><div className="study-bottom"><span>Learning journey</span><b>↗</b></div></div><div className="floating f1"><BookOpen/> <span>New lessons</span></div><div className="floating f2"><Trophy/> <span>Your goals</span></div></div>
      </section>

      <section className="section" id="courses">
        <div className="section-head"><div><div className="kicker">BILIM.ALL ACADEMY</div><h2>{t.tracks}</h2><p>{t.tracksText}</p></div><div className="searchbox"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div></div>
        <div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c==='all'?t.all:c}</button>)}</div>
        <div className="course-grid">{filtered.map((c,i)=><article className="course-card" key={c.id}><div className="course-top"><span className="course-icon">{i%3===0?<GraduationCap/>:i%3===1?<BookOpen/>:<Globe2/>}</span><span className="course-cat">{c.cat}</span></div><h3>{c.name}</h3><p>{c.desc}</p><div className="course-foot"><span>{c.lessons.length} {t.lessons}</span><button onClick={()=>{setActive(c);setAnswer('')}}>{t.open}<ArrowRight size={16}/></button></div></article>)}</div>
        {filtered.length===0&&<p className="empty">{t.noResults}</p>}
      </section>

      <section className="progress-section" id="progress"><div className="progress-copy"><div className="kicker">YOUR JOURNEY</div><h2>{t.progress}</h2><p>{completed} {t.completed}</p></div><div className="progress-number">{completed}<small> / {courses.reduce((n,c)=>n+c.lessons.length,0)}</small></div><div className="big-progress"><span style={{width:`${Math.min(100,completed/44*100)}%`}}/></div></section>

      <section className="about" id="about"><div className="about-icon"><GraduationCap size={30}/></div><div><div className="kicker">ABOUT US</div><h2>{t.about}</h2><p>{t.aboutText}</p></div></section>
    </main>

    <footer><a className="brand" href="#"><span className="brand-mark">B</span><span>BILIM<span className="dot">.</span>ALL</span></a><span>{t.footer}</span><span>© 2026 BILIM.ALL</span></footer>

    {active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="course-cat">{active.cat}</span><h2>{active.name}</h2></div><button className="icon-button" onClick={()=>setActive(null)} aria-label="Close"><X/></button></div><p>{active.desc}</p><h3>{t.lessonList}</h3><div className="lesson-list">{active.lessons.map((lesson,i)=>{const key=active.id+'-'+i;const isDone=done.includes(key);return <div className="lesson-row" key={key}><div className="lesson-num">{String(i+1).padStart(2,'0')}</div><div className="lesson-title">{lesson}<small>{isDone?t.done:'Video + practice'}</small></div><a className="video-link" href={videoUrl(lesson,active.name)} target="_blank" rel="noreferrer"><PlayCircle size={17}/>{t.video}</a><button className={isDone?'done-button':'check-button'} onClick={()=>toggleDone(key)}>{isDone?<CheckCircle2 size={18}/>:t.markDone}</button></div>})}</div><div className="quiz"><h3>{t.quiz}</h3><p>{t.quizQ}</p><div className="answers">{['Астана','Алматы','Шымкент'].map(a=><button className={answer===a?'answer selected':'answer'} key={a} onClick={()=>setAnswer(a)}>{a}</button>)}</div>{answer&&<p className={answer==='Астана'?'feedback good':'feedback'}>{answer==='Астана'?t.correct:t.wrong}</p>}</div><button className="modal-close" onClick={()=>setActive(null)}>{t.close}</button></div></div>}
  </div>
}
