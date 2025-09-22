

export default function MyButton({ count, onClick }) {
    return (
      <button onClick={onClick}>
        Clicado {count} vezes
      </button>
    );
  }