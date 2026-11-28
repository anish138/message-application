# message-application details

**Chats Collection**

Ye collection batayega ki kaun kis se baat kar raha hai.

Agar Anish aur Rohit ke beech chat hai to ek document banega.

JavaScript
{
_id:ObjectId("100"),
 
participants:[
ObjectId("1"),
ObjectId("2")
],
 
isgroup:false,
 
groupname:null,
 
groupadmin:null,
 
lastmessage:ObjectId("500"),
 
timestamp:Date.now()
}


**participants** *Batata hai chat me kaun-kaun hai.*

```bash
participants:[
 ObjectId("1"),
 ObjectId("2")
]

```

**refrence:** 

```bash
participants:[{
 type:mongoose.Schema.Types.ObjectId,
 ref:"UserModel"
 }]
```


**isgroup**  *Batata hai private chat hai ya group chat.*

```bash
isgroup:false   =   private chat
```

```bash
isgroup:true     =  group chat
```

**groupname**  *group chat ke liye.*


```bash
groupname:"MERN Developers"     = agr group chat hai tab
``` 


```bash
    groupname:null             = private chat hai tab
```


**groupadmin**  *group admin ke liye*

```bash
groupadmin:ObjectId("1")      =  group creta hone pat group admin
```

**Reference:**

```bash
groupadmin:{
 type:mongoose.Schema.Types.ObjectId,
 ref:"UserModel"
}
```


**lastmessage**  

```bash
lastmessage:ObjectId("500")
```
**Reference:**

```bash
lastmessage:{
 type:mongoose.Schema.Types.ObjectId,
 ref:"Msgmodel"
}
```


**timestamp**   *message time show karne ke liye*


```bash
timestamp:Date.now      = timestamp:Date.now
```


**MessageDB Collection**   Ye actual messages store karega


```bash
{
 "_id":"500",

 "conversationid":"100",

 "sender":"1",

 "content":"Hello Rohit",

 "type":"text",

 "status":"read",

 "createdAt":"2026-11-24"
}
```


**conversationid**  *Message kis chat ka hai.*


```bash
conversationid:{
 type:mongoose.Schema.Types.ObjectId,
 ref:"chatmodel"
}
```
*Chat Id*


```bash
100
```

Message:

```bash
{
conversationid:"100"
}
```

*Matlab ye message Chat 100 ke andar hai.*



**sender**   *Message kisne bheja.*


```bash
sender:{
 type:mongoose.Schema.Types.ObjectId,
 ref:"UserModel"
}
```

example:-

```bash
sender:"1"
```






**content**   Actual message.

```bash
content:"Hello"

content:"Kaise ho?"

```





**type**  static file ,message,text


```bash
type:{
 type:String,
 enum:["text","image","video","file"],
 default:"text"
}

```


**status**


```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```
```bash

```