import React, { useEffect, useRef } from "react";
import avtar from "./../images/logo.png";

function Home() {
    const headingRef = useRef(null);

    useEffect(() => {
        const element = headingRef.current;
        if (!element) return;
        const text = element.getAttribute("data-text") || "";
        let index = 0;
        let deleting = false;
        const variants = [
            "AI-Powered Web Experiences",
            "Neon Intelligence",
            "Creative Frontend + Thoughtful Backend",
        ];
        let variantIndex = 0;

        function tick() {
            const target = variants[variantIndex];
            if (!deleting) {
                index = Math.min(index + 1, target.length);
            } else {
                index = Math.max(index - 1, 0);
            }
            element.textContent = target.substring(0, index);

            if (!deleting && index === target.length) {
                deleting = true;
                setTimeout(tick, 1200);
                return;
            }
            if (deleting && index === 0) {
                deleting = false;
                variantIndex = (variantIndex + 1) % variants.length;
            }
            const delay = deleting ? 28 : 42;
            setTimeout(tick, delay);
        }

        const timeout = setTimeout(tick, 400);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="min-h-screen">
            <div className="container pt-5 d-flex flex-column align-items-center text-center">
                <img src={avtar} width={160} height={160} alt="Jaimin Patel" style={{ borderRadius: 16, boxShadow: "0 0 0 3px rgba(154,92,255,0.25), 0 10px 40px rgba(0,0,0,0.4)" }} />
                <h1 className="mt-3 ai-gradient-text ai-glow">Jaimin Patel</h1>
                <h4 className="text-muted">(Web Developer)</h4>
                <div className="ai-card ai-border-gradient p-3 px-4 mt-3" style={{ borderRadius: 12 }}>
                    <span className="text-muted">Focused on</span>
                    <div className="h5 mb-0 ai-gradient-text" ref={headingRef} data-text="AI-Powered Web Experiences"></div>
                </div>
                <p className="text-center border-bottom pb-3 mt-4" style={{ maxWidth: 780 }}>
                    Hi I am Jaimin Patel and I am pursuing B.tech from Silver oak University in Ahemdabad. I am currently learning about Web Development and looking forward to become an expentional full stack Developer.
                </p>
                <p className="text-center">
                    <span className="d-mobile-block">Email: jaiminpatel.2309@gmail.com</span>
                    <span className="d-none d-web-contents"> | </span>
                    <span className="d-mobile-block">Phone: +91-7984629518</span>
                </p>
                <p className="text-center">Address: 1, Shivalay Park-2 ,Near Madhav School,Vastral ,Ahmedabad.</p>
            </div>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-md-8">
                        <div className="card ai-card ai-border-gradient">
                            <div className="card-body">
                                <h5 className="card-title fw-bold pb-3">Skills</h5>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div>
                                            <p className="mb-0">HTML</p>
                                            <div className="progress">
                                                <div className="progress-bar progress-bar-striped bg-success" role="progressbar" style={{ width: "50%" }}>50%</div>
                                            </div>
                                        </div>
                                        <div className="pt-3">
                                            <p className="mb-0">CSS</p>
                                            <div className="progress">
                                                <div className="progress-bar progress-bar-striped bg-info" role="progressbar" style={{ width: "60%" }} >60%</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div>
                                            <p className="mb-0">PYTHON</p>
                                            <div className="progress">
                                                <div className="progress-bar progress-bar-striped " role="progressbar" style={{ width: "70%" }}>70%</div>
                                            </div>
                                        </div>
                                        <div className="pt-3">
                                            <p className="mb-0">REACTJS</p>
                                            <div className="progress">
                                                <div className="progress-bar progress-bar-striped bg-danger" role="progressbar" style={{ width: "80%" }} >80%</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card ai-card ai-border-gradient">
                            <div className="card-body">
                                <h5 className="card-title fw-bold pb-3">Hobbies</h5>
                                <span className="badge bg-primary me-3 mb-3 p-2">Play Cricket</span>
                                <span className="badge bg-secondary me-3 mb-3 p-2">Travelling</span>
                                <span className="badge bg-success me-3 mb-3 p-2">Lisining Song</span>
                                <span className="badge bg-danger me-3 mb-3 p-2">Play Mobile Game</span>
                                <span className="badge bg-warning text-dark me-3 mb-3 p-2">Warning</span>
                                <span className="badge bg-info text-dark me-3 mb-3 p-2">Info</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;