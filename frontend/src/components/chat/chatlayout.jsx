import { Sidebar } from "./sidebar/sidebar";
import { ChatWindow } from "./conversation/chatwindow";

export function ChatLayout() {
  return (
    <div className="container-fluid vh-100 bg-light p-0">

            <div className="row g-0 h-100">

                {/* Left Sidebar */}
                <div className="col-md-4 col-lg-4 col-xl-3 border-end bg-white">

                    <Sidebar />

                </div>

                {/* Right Chat Window */}
                <div className="col-md-8 col-lg-8 col-xl-9">

                    <ChatWindow />

                </div>

            </div>

        </div>
  );
}