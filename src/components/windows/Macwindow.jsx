import React from 'react'
import { Rnd } from 'react-rnd'
import "./window.css"

const MacWindow = ({ children, width = 720, height = 460, windowName, setWindowsState }) => {
    const closeWindow = () => {
        setWindowsState((state) => ({
            ...state,
            [windowName]: false,
        }))
    }

    return (
        <Rnd
            default={{
                x: 120,
                y: 80,
                width,
                height,
            }}
            minWidth={320}
            minHeight={240}
            bounds="parent"
            dragHandleClassName="nav"
        >
            <div className="window">
                <div className="nav">
                    <div className="dots">
                        <button className="dot red" type="button" onClick={closeWindow} aria-label={`Close ${windowName}`}></button>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>

                    <div className="title"><p>varunvisoriya -v15</p></div>

                </div>
                <div className="main-content">
                    {children}
                </div>
            </div>
        </Rnd>
    )
}

export default MacWindow
