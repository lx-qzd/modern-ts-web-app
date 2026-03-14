import { useState, useEffect } from 'react';
import { api } from '../api/client';
import type { Post, AsyncState } from '../types/domain';

export function usePosts() {
  const [state, setState] = useState<AsyncState<Post[]>>({ status: 'idle' });

  useEffect(() => {
    let mounted = true;

    async function fetchPosts() {
      setState({ status: 'loading' });
      try {
        const posts = await api.get<Post[]>('/posts');
        if (mounted) {
          setState({ status: 'success', data: posts });
        }
      } catch (error) {
        if (mounted) {
          setState({ 
            status: 'error', 
            error: error instanceof Error ? error.message : 'Failed to fetch posts' 
          });
        }
      }
    }

    fetchPosts();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
