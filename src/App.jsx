import { useState, useEffect } from "react";
import "./App.css";

const QuoteCard = ({ quote }) => {
	return (
		<div className="quote-card">
			<div className="quote-content">
				<span className="quote-icon">“</span>
				<p>{quote.content}</p>
			</div>
			<div className="quote-footer">
				<div className="author-info">
					<span className="author-name">— {quote.author}</span>
				</div>
				{quote.tags && quote.tags.length > 0 && (
					<div className="quote-tags">
						{quote.tags.map((tag, index) => (
							<span key={index} className="tag">
								{tag}
							</span>
						))}
					</div>
				)}
			</div>
		</div>
	);
};

function App() {
	const [quotes, setQuotes] = useState([]);

	useEffect(() => {
		async function fetchQuotes() {
			try {
				const response = await fetch(
					"https://api.freeapi.app/api/v1/public/quotes",
				);

				const data = await response.json();
				console.log(data);
				if (data.success) {
					setQuotes(data.data.data);
				}
			} catch (error) {
				console.log("Error fetching quotes");
			}
		}
		fetchQuotes();
	}, []);

	return (
		<div className="app-container">
			<header className="app-header">
				<h1>Daily Wisdom</h1>
				<p>A collection of thoughts from great minds.</p>
			</header>

			<main className="quotes-grid">
				{quotes.map((quote) => (
					<QuoteCard key={quote.id} quote={quote} />
				))}
			</main>
		</div>
	);
}

export default App;
