
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getRepositories, addRepository, removeRepository, updateRepositoryStatus } from '../utils/repositoryApi';
import type { Repository } from '../types/db';

const Repositories: React.FC = () => {
  const { user } = useAuth();
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [repoUrl, setRepoUrl] = useState('');
  const [repoName, setRepoName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRepos = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const repos = await getRepositories(user.id);
      setRepositories(repos);
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRepos();
    // eslint-disable-next-line
  }, [user]);

  const handleAddRepo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      await addRepository(user.id, repoUrl, repoName);
      setRepoUrl('');
      setRepoName('');
      fetchRepos();
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleRemoveRepo = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await removeRepository(id);
      fetchRepos();
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleStatusChange = async (id: string, status: 'active' | 'inactive') => {
    setLoading(true);
    setError(null);
    try {
      await updateRepositoryStatus(id, status);
      fetchRepos();
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Repositories</h1>
      <form onSubmit={handleAddRepo} className="flex flex-col gap-2 mb-4">
        <input
          type="text"
          placeholder="Repository URL"
          value={repoUrl}
          onChange={e => setRepoUrl(e.target.value)}
          className="bg-secondary text-text px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Repository Name"
          value={repoName}
          onChange={e => setRepoName(e.target.value)}
          className="bg-secondary text-text px-3 py-2 rounded"
          required
        />
        <button type="submit" className="bg-accent text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? 'Adding...' : 'Add Repository'}
        </button>
      </form>
      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
      <div className="flex flex-col gap-2">
        {repositories.length === 0 && <div className="text-secondary">No repositories added.</div>}
        {repositories.map(repo => (
          <div key={repo.id} className="bg-background rounded p-3 flex justify-between items-center">
            <div>
              <div className="font-semibold">{repo.name}</div>
              <div className="text-xs text-secondary">{repo.url}</div>
              <div className="text-xs">Status: <span className={repo.status === 'active' ? 'text-green-500' : 'text-red-500'}>{repo.status}</span></div>
            </div>
            <div className="flex gap-2">
              <button
                className="bg-secondary text-text px-2 py-1 rounded"
                onClick={() => handleStatusChange(repo.id, repo.status === 'active' ? 'inactive' : 'active')}
                disabled={loading}
              >
                {repo.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
              <button
                className="bg-red-500 text-white px-2 py-1 rounded"
                onClick={() => handleRemoveRepo(repo.id)}
                disabled={loading}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Repositories;
