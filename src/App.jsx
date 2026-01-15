import { useState, useEffect } from 'react'
import Form from './components/Form'
import MemoryCard from './components/MemoryCard'
import { getRandomEmojisFromCategory } from './data/emojis'


export default function App() {
    const [isGameOn, setIsGameOn] = useState(false)
    const [emojisData, setEmojisData] = useState([])
    const [selectedCards, setSelectedCards] = useState([])
    const [matchedCards, setMatchedCards] = useState([])
    const [isGameOver, setIsGameOver] = useState(false)

    console.log(`isGameOn: ${isGameOn} isGameOver: ${isGameOver}`)

    useEffect(() => {
        if (selectedCards.length === 2 && selectedCards[0].name === selectedCards[1].name) {
            setMatchedCards(prevMatchedCards => [...prevMatchedCards, ...selectedCards])
        }
    }, [selectedCards])

    useEffect(() => {
        if (isGameOn && matchedCards.length === emojisData.length) {
            setIsGameOver(true)
        }
     }, [matchedCards])

    function startGame(e) {
        e.preventDefault()
        setEmojisData(getEmojisArray(getRandomEmojisFromCategory("smileys and people", 5)))
        setIsGameOn(true)
    }
    
    function turnCard(name, index) {
        const selectedCardEntry = selectedCards.find(emoji => emoji.index === index)
        
        if (!selectedCardEntry && selectedCards.length < 2) {
            setSelectedCards(prevSelectedCards => [...prevSelectedCards, { name, index }])
        } else if (!selectedCardEntry && selectedCards.length === 2) {
            setSelectedCards([{ name, index }])
        }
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