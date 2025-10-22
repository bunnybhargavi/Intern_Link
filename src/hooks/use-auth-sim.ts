import { useState, useEffect } from 'react';
import type { User } from '@/lib/types';
import { getCurrentUser } from '@/lib/data';

// This is a simulated auth hook that mimics fetching a user.
// In a real application, this would be replaced with a proper
// authentication hook that uses Firebase Auth.

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error("Failed to fetch user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, loading, isAuthenticated: !!user };
}
