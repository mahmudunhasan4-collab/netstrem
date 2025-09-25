import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../utils/supabaseClient';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const [email, setEmail] = useState(user?.email || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const { error } = await supabase.from('users').update({ email, avatar_url: avatarUrl }).eq('id', user?.id);
      if (error) throw error;
      setSuccess('Profile updated!');
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !user) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    const file = e.target.files[0];
    const filePath = `avatars/${user.id}/${file.name}`;
    try {
      const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      setAvatarUrl(data.publicUrl);
      setSuccess('Avatar uploaded!');
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <form onSubmit={handleProfileUpdate} className="flex flex-col gap-4 mb-4">
        <div className="flex flex-col items-center gap-2">
          <img
            src={avatarUrl || '/default-avatar.png'}
            alt="Avatar"
            className="w-24 h-24 rounded-full object-cover border"
          />
          <input type="file" accept="image/*" onChange={handleAvatarUpload} className="mt-2" />
        </div>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="bg-secondary text-text px-3 py-2 rounded"
          required
        />
        <button type="submit" className="bg-accent text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        {success && <div className="text-green-500 text-sm">{success}</div>}
      </form>
      <button onClick={handleLogout} className="bg-secondary text-text px-4 py-2 rounded w-full" disabled={loading}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
