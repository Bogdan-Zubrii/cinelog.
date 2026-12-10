export default function ErrorMessage({ text, onRetry }) {
  return (<div className="error" role="alert"><p>{text}</p><button onClick={onRetry}>Спробувати ще</button></div>);
}
