import { Layout } from "./components/layout/Layout";
import { ChatArea } from "./features/chat/ChatArea";

function App() {
  return (
    <Layout>
      <div className="bg-red-600 text-white text-center py-2 font-bold z-[100] relative">
        DAWDA AI v2.0 READY - IF YOU SEE THIS, THE UPDATES ARE LIVE
      </div>
      <ChatArea />
    </Layout>
  );
}

export default App;
