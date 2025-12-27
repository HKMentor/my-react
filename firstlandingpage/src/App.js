import "./App.css";
import bg from "./asset/images/bg.jpg";
import logo from "./asset/images/logo.png";

function App() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="content">
        <img src={logo} alt="Logo" className="logo" />

        <h1 className="title">
          Build Stunning <span>Digital Experiences</span>
        </h1>

        <p className="subtitle">
          We help brands grow with modern design, clean code, and powerful ideas.
        </p>

        <div className="buttons">
          <a
            href="https://www.linkedin.com/in/hooria-fatima-sheikh-hashmi-54753927b/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary"
          >
            LinkedIn
          </a>

          <a
            href="https://www.instagram.com/itss_hooria?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="btn outline"
          >
            Instagram
          </a>

          <a
            href="https://github.com/HKMentor"
            target="_blank"
            rel="noopener noreferrer"
            className="btn outline"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
