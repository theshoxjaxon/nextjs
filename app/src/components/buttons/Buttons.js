// 1. Kichik komponent (Tugma)
function MyButton() {
    return (
        <button className="bg-green-500 px-4 py-2 rounded">
            Meni bos! 🚀
        </button>
    );
}
const ism = "Ali";

// JSX namunasi
const element = (
    <div className="bg-blue-500 p-4">
        <h1>Salom, {ism}! 👋</h1>
        <p>Bugun sana: {new Date().toLocaleDateString()}</p>
    </div>
);

// 2. Asosiy sahifa komponenti
export default function Page() {
    return (
        <main>
            <h1>Bosh sahifa</h1>
            <MyButton /> {/* Komponentni qayta ishlatish */}
            <MyButton />
        </main>
    );
}