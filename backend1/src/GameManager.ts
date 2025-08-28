import { WebSocket } from "ws";
export class GameManager {
    private games :Game[];
    private pendingUser: WebSocket;
    private users:WebSocket[];
    constructor(){
        this.games=[];
      

    }

    addUser(socket:WebSocket){
        this.users.push(socket);
        this.addHandler(socket)
    }

    removeUSer(socket:WebSocket){

    }

    private addHandler(socket:WebSocket){
        socket.on("mwssage",(data)=>{
            const message = JSON.parse(data.toString())

            if(message.type==="create"){
                this.pendingUser=socket;
                this.creteGame();
            }
            if(message.type==="init_game"){
                this.joinGame(socket);
            }
        })
    }
}


