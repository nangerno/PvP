import { io } from 'socket.io-client';
const socket = io('http://localhost:3000');
// const socket = io('http://localhost:3000');
// const socket = io('wss://api.thelootyard.com/ws', {
//     withCredentials: true,
//     transports: ['websocket', 'polling'],
// });
export default socket;
