import { io } from 'socket.io-client';

// const socket = io('http://66.29.133.148:3000');
// const socket = io('http://localhost:3000');
const socket = io('https://api.thelootyard.com', {
    withCredentials: true
});
export default socket;
