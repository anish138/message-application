
import { useContext } from "react";
import ChatContext from "../chatlayout";

export function SearchUsers() {

    const {
        users,
        LoginUserId,
        allMessages,
        setsearchuser,
        setIsSearching
    } = useContext(ChatContext);

    const data = users.filter(
        user => user._id !== LoginUserId
    );

    function handleSearch(e) {

        const value = e.target.value.trim().toLowerCase();

        setIsSearching(value.length > 0);

        if (!value) {
            setsearchuser([]);
            return;
        }

        const results = new Map();

        // Search by username
        data.filter(user =>
            user?.name?.toLowerCase().includes(value)
        ).forEach(user => {
            results.set(user._id, {
                ...user,
                matchedMessages: []
            });
        });

        // Search by message content
        allMessages.forEach(chat => {

            const matched = chat.messages.filter(message =>
                message?.content?.toLowerCase().includes(value)
            );

            if (matched.length > 0 && chat.user) {

                const existing = results.get(chat.user._id);

                results.set(chat.user._id, {
                    ...chat.user,
                    matchedMessages: [
                        ...(existing?.matchedMessages || []),
                        ...matched
                    ]
                });
            }

        });

        setsearchuser([...results.values()]);
    }

    return (
        <div className="p-3 border-bottom">

            <div className="input-group">

                <span className="input-group-text bg-light border-end-0">
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="form-control bg-light border-start-0"
                    placeholder="Search users or messages..."
                    onChange={handleSearch}
                />

            </div>

        </div>
    );
}
