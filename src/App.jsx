import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './styles/App.css'
import { PersonalInfo } from './components/PersonalDetails'
import { EducationInfo } from './components/Education'
import { ExperienceInfo } from './components/Experience'

function App() {
    return (
        <div className='app-container'>
            <aside className='forms-sidebar'>
                <PersonalInfo />
                <EducationInfo />
                <ExperienceInfo />
            </aside>
        </div>
    )
}

export default App
