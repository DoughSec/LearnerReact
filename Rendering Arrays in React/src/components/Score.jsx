export default function Score({ score }) {
    return (
        <div className="score-item">
            <span className="date">{score.date}</span>
            <span className="score-value">{score.score}</span>
        </div>
    );
}