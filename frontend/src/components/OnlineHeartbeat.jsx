import { useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';

const BACKEND_URL = 'http://localhost:3000'; // Adjust if deployed

function ClerkHeartbeat() {
    const { user, isSignedIn } = useUser();

    useEffect(() => {
        if (!isSignedIn || !user) return;

        const sendHeartbeat = async () => {
            try {
                await fetch(`${BACKEND_URL}/api/heartbeat`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        userId: user.id,
                        userInfo: {
                            firstName: user.firstName,
                            imageUrl: user.imageUrl,
                            username: user.username
                        }
                    }),
                });
            } catch (error) {
                console.error('Heartbeat failed:', error);
            }
        };

        // Send immediately
        sendHeartbeat();

        // Then every 10 seconds
        const interval = setInterval(sendHeartbeat, 10000);

        return () => clearInterval(interval);
    }, [user, isSignedIn]);

    return null; // This component renders nothing
}

export default function OnlineHeartbeat({ clerkEnabled = false }) {
    // Without a Clerk publishable key there is no user identity to send heartbeats for.
    if (!clerkEnabled) return null;

    return <ClerkHeartbeat />;
}
