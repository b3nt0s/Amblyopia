import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useNavigate } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)
  const navigate = useNavigate();

  return (
    <>
      <section id="center">
        <div>
          <h1>Amblyopia</h1>
          <p>
            Play <code>games</code> train <code>eyes</code>
          </p>
          <br/>
          <button
            type="button"
            className="counter"
            onClick={() => navigate('/games')}
          >
            Start Interactive Treatment
          </button>
        </div>
      </section>
      {/* <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button> */}

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Learn about Amblyopia</h2>
          <p>Get your questions answered</p>
          <ul>
            <li>
              <a href="https://en.wikipedia.org/wiki/Amblyopia" target="_blank">
                <img className="logo" src={"https://www.wikipedia.org/portal/wikipedia.org/assets/img/Wikipedia-logo-v2@2x.png"} alt="" />
                Wikipedia
              </a>
            </li>
            <li>
              <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/amblyopia-lazy-eye#:~:text=Amblyopia%20(also%20called%20lazy%20eye,the%20sight%20from%201%20eye." target="_blank">
                <img className="logo" src={"data:image/png;base64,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"} alt="" />
                NIH
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Amblyopia community</p>
          <ul>
            {/* <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li> */}
            <li>
              <a href="#" target="_blank">
                  <img className="logo" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyrlhT8TQuJWEMKRQjiOsHt2PoY5IqiOpJRQ&s"} alt="" />
                Facebook
              </a>
            </li>
            <li>
              <a href="#" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
