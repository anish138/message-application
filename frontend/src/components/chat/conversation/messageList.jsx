
import { useContext, useEffect, useRef } from "react";
import ChatContext from "../chatlayout";
import { MessageBubble } from "./messagebubble";

export function MessageList() {

    const {messages} = useContext(ChatContext)

    const scrollref = useRef(null)

    useEffect(()=>{
        if(scrollref.current){
            scrollref.current?.scrollIntoView({behavior:"auto"})
        }
    },[messages])

    return (
        <div className="flex-grow-1 overflow-auto p-3">

            <div className="d-flex flex-column gap-3">

                {messages.map((message) => (

                    <MessageBubble
                        key={message._id}
                        message={message}
                    />

                ))}

                <div ref={scrollref}></div>

            </div>

        </div>
    );
}
