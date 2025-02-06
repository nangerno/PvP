import { io } from 'socket.io-client';

const socket = io('https://66.29.133.148:3000');
// const socket = io('http://localhost:3000');
// const socket = io('https://thelootyard.com/gridlock');
export default socket;
