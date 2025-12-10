import "./App.css";
import { ChatContainer } from "./components";

function App() {
  return (
    <div className="flex h-screen bg-white text-gemini-text-primary-light font-sans">
      <main className="flex-1 flex flex-col h-full relative overflow-hidden px-4 sm:px-8 md:px-12">
        <ChatContainer />
      </main>
    </div>
  );
}

export default App;
