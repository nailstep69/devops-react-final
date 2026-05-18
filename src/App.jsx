import "./App.css";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
      <>
        <HomePage />

        <section className="features">
          <div className="card">
            <h2>Docker</h2>

            <p>
              The application is fully containerized using Docker.
            </p>
          </div>

          <div className="card">
            <h2>CI/CD</h2>

            <p>
              GitHub Actions automatically deploys the application.
            </p>
          </div>

          <div className="card">
            <h2>AWS</h2>

            <p>
              The project is hosted on AWS Linux VM.
            </p>
          </div>
        </section>

        <AboutPage />

        <footer className="footer">
          <p>Created by Nail | DevOps Final Exam</p>
        </footer>
      </>
  );
}

export default App;