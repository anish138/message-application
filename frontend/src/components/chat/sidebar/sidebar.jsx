
import { SidebarHeader } from "./sidebarheader";
import { SearchUsers } from "./searchusers";
import { ChatList } from "./chatlist";


export function Sidebar() {

    return (
        <div className="d-flex flex-column vh-100 bg-white">

            <SidebarHeader />

            <SearchUsers />

            <ChatList/>

        </div>
    );
}
