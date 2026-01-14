export default function MemoryCard({ handleClick, data }) {

    const getEmojiFromUnicode = (unicode) => {
        const codePoint = parseInt(unicode.replace('U+', ''), 16)
        return String.fromCodePoint(codePoint)
    }

    const emojiEl = data.map((emoji, index) =>
        <li key={index} className="card-item">
            <button
                className="btn btn--emoji"
                onClick={() => handleClick(emoji.name, index)}
            >
                {getEmojiFromUnicode(emoji.unicode[0])}
            </button>
        </li>
    )
    
    return <ul className="card-container">{emojiEl}</ul>
}