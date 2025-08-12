import { WebSocketServer } from 'ws'
const wss = new WebSocketServer({ port: 8088 })
wss.on('connection', (ws)=>{
  ws.on('message', (buf)=>{
    for(const client of wss.clients){
      if(client !== ws && client.readyState === ws.OPEN){
        client.send(buf)
      }
    }
  })
})
console.log('WS server on ws://localhost:8088')
