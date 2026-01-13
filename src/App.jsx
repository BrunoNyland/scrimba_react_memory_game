import { useState } from 'react'
import Form from './components/Form'
import MemoryCard from './components/MemoryCard'
import { getRandomEmojisFromCategory } from './data/emojis'


export default function App() {
    const [isGameOn, setIsGameOn] = useState(false)
    const [emojisData, setEmojisData] = useState([])

    function startGame(e) {
        e.preventDefault()
        setEmojisData(getEmojisArray(getRandomEmojisFromCategory("smileys and people", 20)))
        setIsGameOn(true)
    }
    
    function turnCard() {
        console.log("Memory card clicked")
    }

    function getEmojisArray(data) {
        const pairedEmojisArray = [...data, ...data]

        for (let i = pairedEmojisArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pairedEmojisArray[i], pairedEmojisArray[j]] = [pairedEmojisArray[j], pairedEmojisArray[i]]
        }
        
        return pairedEmojisArray
    }

    return (
        <main>
            <h1>Memory</h1>
            {!isGameOn && <Form handleSubmit={startGame} />}
            {isGameOn && <MemoryCard handleClick={turnCard} data={emojisData}/>}
        </main>
    )
}