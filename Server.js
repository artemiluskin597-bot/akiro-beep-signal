const { PeerServer } = require('peer');
const PORT = process.env.PORT || 3000;
const server = PeerServer({ port: PORT, path: '/peer' });
server.on('connection', c => console.log('connected:', c.getId()));
server.on('disconnect', c => console.log('disconnected:', c.getId()));
console.log('PeerJS signaling server running on port ' + PORT);
