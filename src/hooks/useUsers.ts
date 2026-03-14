import { useState, useEffect } from 'react';
import { api } from '../api/client';
import type { User, AsyncState } from '../types/domain';

export function useUsers() {
  const [state, setState] = useState<AsyncState<User[]>>({ status: 'idle' });

  useEffect(() => {
    let mounted = true;

    async function fetchUsers() {
      setState({ status: 'loading' });
      try {
        const users = await api.get<User[]>('/users');
        if (mounted) {
          setState({ status: 'success', data: users });
        }
      } catch (error) {
        if (mounted) {
          setState({ 
            status: 'error', 
            error: error instanceof Error ? error.message : 'Failed to fetch users' 
          });
        }
      }
    }

    fetchUsers();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
