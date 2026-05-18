function AboutPage() {
    return (
        <section className="about">
            <div className="about-text">
                <h2>About This Project</h2>

                <p>
                    This project was created for the final DevOps exam.
                </p>

                <p>
                    Technologies used:
                    React, Vite, Docker, Docker Hub,
                    GitHub Actions and AWS EC2.
                </p>
            </div>

            <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                alt="server"
            />
        </section>
    );
}

export default AboutPage;