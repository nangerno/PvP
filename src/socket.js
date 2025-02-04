import { io } from 'socket.io-client';

const socket = io('https://66.29.133.148:3000', {
    secure: true,
    rejectUnauthorized: false
  });

export default socket;
