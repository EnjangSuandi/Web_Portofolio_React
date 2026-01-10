import './App.css'
import HackerText from './HackerText'

function App() {  
  return (
    <main>
      <nav>
        <ul className='link-navbar'>
          <li><a href="#">[h] home</a></li>
          <li><a href="#">[b] blog</a></li>
          <li><a href="#">[p] project</a></li>
        </ul>
      </nav>

      <header>
        <h1>
          <HackerText text="Enjang suandi"></HackerText>
        </h1>
        <p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="1em"
            height="1em">
            <path
              fill="currentColor"
              d="M14 6V4h-4v2zM4 8v11h16V8zm16-2c1.11 0 2 .89 2 2v11c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2l.01-11c0-1.11.88-2 1.99-2h4V4c0-1.11.89-2 2-2h4c1.11 0 2 .89 2 2v2z"
            ></path>
          </svg> UI/UX Designer | Web Developer</p>
        <p>
          <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em">
      <path
        fill="currentColor"
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7M7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9"
      ></path>
      <circle cx="12" cy="9" r="2.5" fill="currentColor"></circle>
    </svg> Sumedang, Indonesia</p>
        <p className='detail'>Saya adalah problem solver yang gemar menerjemahkan ide kompleks menjadi antarmuka yang sederhana. Saat ini sedang menempuh studi Informatika semester 5 sambil mengerjakan berbagai proyek desain UI/UX dan pengembangan aplikasi web yang responsif.</p>
      </header>

      <section>
        <h2><a>* </a>
          <HackerText text="Project"></HackerText>
        </h2>
        <div className='link-project'>
          <a href="">Rompok Kayu</a>
          <p className='description'>UI/UX Designer | 2025</p>
          <p>Project kelompok mata kuliah UI/UX</p>
        </div>
          <div className='link-project'>
          <a href="">Web Portofolio</a>
          <p className='description'>Web Developer | 2025</p>
          <p>Project pribadi pembuatan web portofolio</p>
        </div>
      </section>

      <section>
        <h2><a>* </a>
          <HackerText text="Links"></HackerText>
        </h2>
        <div className='link-comunication'>
          <a href="#">email</a>
          <a href="#">github</a>
          <a href="#">linkedin</a>
        </div>
      </section>
    </main>
  )
}

export default App
