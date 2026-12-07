
import { SidebarHeader } from "./sidebarheader";
import { SearchUsers } from "./searchusers";
import { ChatList } from "./chatlist";

export function Sidebar({ users, selectedUser, onSelectUser }) {

    return (
        <div className="d-flex flex-column vh-100 bg-white">

            <SidebarHeader />

            <SearchUsers />

            <ChatList
                users={users}
                selectedUser={selectedUser}
                onSelectUser={onSelectUser}
            />

        </div>
    );
}
