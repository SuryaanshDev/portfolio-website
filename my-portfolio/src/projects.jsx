import infintyVideo from "../src/assets/videos/infinity_invaders.mp4"

function Projects() {

    return(
        <div className="project-container">

            <h1 className="main-heading">Projects</h1>

            <br /><br />

            <h2 className="proj-head">Infinity Invaders</h2>

            <div className="proj-container">

                <div className="vid-box">

                    <video autoplay loop controls>
                        <source src={infintyVideo} type="video/mp4"></source>
                    </video>

                </div>

                <div className="description-container">

                    <h3>Description</h3>
                    <p className="desc-text">A classic Space Invaders inspired arcade game built entirely in C++ using the SFML library. This project serves as a learning experience to deepen understanding of C++ programming and game development fundamentals.</p>

                </div>

            </div>

            <h2 className="proj-head">WinChat</h2>

            <div className="proj-container">

                <div className="vid-box">

                </div>

                <div className="description-container">
                    <h3>Description</h3>
                    <p className="desc-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, molestias repellendus officiis recusandae sapiente, ipsa illum fugit voluptas, quis minima deleniti. Praesentium mollitia saepe inventore expedita amet eaque cumque tenetur?</p>
                </div>

            </div> 

            <h2 className="proj-head">Image-Generator</h2>

            <div className="proj-container">

                <div className="vid-box">

                </div>

                <div className="description-container">
                    <h3>Description</h3>
                    <p className="desc-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, molestias repellendus officiis recusandae sapiente, ipsa illum fugit voluptas, quis minima deleniti. Praesentium mollitia saepe inventore expedita amet eaque cumque tenetur?</p>
                </div>

            </div>
        </div>        
    );
}

export default Projects;