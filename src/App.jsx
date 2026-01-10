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
        <p className='head'>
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
        <p className='head'>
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
          <p>
            <a href="#">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="1em"
                height="1em">
                <path
                  fill="currentColor"
                  d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0l-8 5l-8-5zm0 12H4V8l8 5l8-5z"
                ></path>
              </svg>email</a>
          </p>
          <p>
          <a href="#">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="1em"
              height="1em">
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M12.006 2a9.85 9.85 0 0 0-6.484 2.44a10.32 10.32 0 0 0-3.393 6.17a10.48 10.48 0 0 0 1.317 6.955a10.05 10.05 0 0 0 5.4 4.418c.504.095.683-.223.683-.494c0-.245-.01-1.052-.014-1.908c-2.78.62-3.366-1.21-3.366-1.21a2.7 2.7 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621c.317.044.62.163.885.346c.266.183.487.426.647.71c.135.253.318.476.538.655a2.08 2.08 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37c-2.219-.259-4.554-1.138-4.554-5.07a4.02 4.02 0 0 1 1.031-2.75a3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05c.37.858.406 1.828.101 2.713a4.02 4.02 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.47 2.47 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814c0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421a10.47 10.47 0 0 0 1.313-6.948a10.32 10.32 0 0 0-3.39-6.165A9.85 9.85 0 0 0 12.007 2Z"
                clipRule="evenodd"
              ></path>
            </svg> github</a>            
          </p>
          <p>
            <a href="#">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="1em"
              height="1em">
              <g fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M12.51 8.796v1.697a3.74 3.74 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766c-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483a1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.6 1.6 0 0 1 1.6 1.606"
                  clipRule="evenodd"
                ></path>
                <path d="M7.2 8.809H4V19.5h3.2z"></path>
              </g>
            </svg>linkedin</a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
