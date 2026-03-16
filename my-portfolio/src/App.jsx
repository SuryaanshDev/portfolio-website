import { useState } from 'react'
import Navbar from './navbar.jsx';
import Intro from './intro.jsx';
import Language from './language.jsx';
import DevTools from './devTools.jsx';
import Projects from './projects.jsx';
import Contact from './contact.jsx';

function App() {

    return(
        <>
            <Navbar/>
            <Intro/>
            <div className='skills-container'>
                <Language/>
                <DevTools/>
            </div>
            <Projects/>
            <Contact/>
        </>
    );
}

export default App;
