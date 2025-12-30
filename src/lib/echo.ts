import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

import { authenticatedApi } from './axios';

declare global {
    interface Window {
        Pusher: typeof Pusher;
    }
}

window.Pusher = Pusher;

export const echo = new Echo({
    broadcaster: 'pusher',
    cluster: 'mt1',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: Number(import.meta.env.VITE_REVERB_PORT),
    wssPort: Number(import.meta.env.VITE_REVERB_PORT),
    forceTLS: import.meta.env.VITE_REVERB_SCHEME,
    encrypted: false,
    disableStats: true,
    enabledTransports: ['ws', 'wss'],

    authorizer: (channel) => {
        return {
            authorize: (socketId, callback) => {
                authenticatedApi
                    .post('/broadcasting/auth', {
                        socket_id: socketId,
                        channel_name: channel.name,
                    })
                    .then((response) => {
                        callback(null, response.data);
                    })
                    .catch((error) => {
                        callback(error, null);
                    });
            },
        };
    },
});
