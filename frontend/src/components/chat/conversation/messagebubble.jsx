import { useContext, useEffect, useRef } from "react";
import ChatContext from "../chatlayout";

export function MessageBubble({ message }) {

    const { LoginUserId } = useContext(ChatContext);

    const senderId = message?.sender?._id || message?.sender;

    const verifyuser = senderId === LoginUserId;


    return (

        <div
            className={`d-flex ${verifyuser ? "justify-content-end" : "justify-content-start"}`} >

            <div className={`p-3 rounded-3 shadow-sm ${verifyuser ? "bg-success-subtle" : "bg-white"}`}
                style={{
                    maxWidth: "75%"
                }}
            >

                <div className="text-break"  >
                
                        {message?.content}
                   


                </div>

                <div className=" d-flex justify-content-end align-items-center gap-1 mt-1" >

                    <small className="text-muted ">

                        {
                            new Date(message.createdAt).toLocaleTimeString([],
                                {
                                    hour: "2-digit",
                                    minute: "2-digit"
                                }
                            )
                        }

                    </small>

                    {verifyuser && (

                        <i
                            className="
                            bi bi-check2-all
                            text-primary
                            "
                        ></i>

                    )}

                </div>

            </div>

        </div>

    );

}