import { useState, useEffect } from 'react';
import { UserAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { supabase } from '../components/SupabaseClient';
import './Profile.css';
import games from '../assets/games.json'

function Profile() {
  const [activeTab, setActiveTab] = useState(games.games[0].title);
  const { session } = UserAuth();
  const user = session?.user;
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [joinedDate, setJoinedDate] = useState(new Date());

  // If user tries to brute force profile, give error page
  if (!user) {
    return <Navigate to="/NotLoggedIn" replace />;
  }

  useEffect(() => {
    let isMounted = true;

    async function loadProfileStats() {
      if (!user?.id) {
        if (isMounted) {
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError(null);

      const { data: profile, error: selectError } = await supabase
        .from('profile_stats')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (!isMounted) return;

      if (selectError) {
        setError(selectError.message);
        setLoading(false);
        return;
      }

      const today = new Date();
      const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const lastLoginDate = profile?.last_login ? new Date(profile.last_login) : null;
      const startOfLastLogin = lastLoginDate
        ? new Date(lastLoginDate.getFullYear(), lastLoginDate.getMonth(), lastLoginDate.getDate())
        : null;
      setJoinedDate(new Date(profile?.joined));
      let nextProfile = profile;

      if (!profile) {
        const { data: createdProfile, error: insertError } = await supabase
          .from('profile_stats')
          .insert({
            id: user.id,
            login_count: 1,
            login_streak: 1,
            last_login: today.toISOString(),
          })
          .select('*')
          .single();

        if (!isMounted) return;

        if (insertError) {
          setError(insertError.message);
          setLoading(false);
          return;
        }

        nextProfile = createdProfile;
      } else if (startOfLastLogin?.getTime() !== startOfToday.getTime()) {
        const daysSinceLastLogin = startOfLastLogin
          ? Math.round((startOfToday.getTime() - startOfLastLogin.getTime()) / (1000 * 60 * 60 * 24))
          : 1;

        const nextStreak = daysSinceLastLogin <= 1 ? (Number(profile.login_streak) || 0) + 1 : 1;
        const nextCount = (Number(profile.login_count) || 0) + 1;

        const { data: updatedProfile, error: updateError } = await supabase
          .from('profile_stats')
          .update({
            login_streak: nextStreak,
            login_count: nextCount,
            last_login: today.toISOString(),
          })
          .eq('id', user.id)
          .select('*')
          .single();

        if (!isMounted) return;

        if (updateError) {
          setError(updateError.message);
          setLoading(false);
          return;
        }

        nextProfile = updatedProfile;
      }

      if (isMounted) {
        setUserInfo(nextProfile);
        setLoading(false);
      }
    }

    loadProfileStats();

    return () => {
      isMounted = false;
    };
  }, [user?.id]);


  if (loading) {
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div>Could not load profile stats: {error}</div>;
  }

  return (
    <section className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-wrap">
          {user.user_metadata?.avatar_url ? (
            <img
              src={user.user_metadata.avatar_url}
              alt={user.user_metadata.full_name}
              className="profile-avatar"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="profile-avatar-letter">
              {(user.user_metadata?.first_name?.[0] || user.email[0]).toUpperCase()}
            </div>
          )}
        </div>

        <div className="profile-info">
          <h1>{session?.user?.user_metadata.full_name}</h1>
          <p className="profile-email">{session?.user?.email}</p>
          <div className="profile-meta">
            <span className="meta-item">Joined {joinedDate.toLocaleDateString()}</span>
          </div>
        </div>

        <div className="profile-stat-boxes">
          <div className="stat-box">
            <span disabled={loading} className="stat-number">{userInfo?.login_count ?? 0}</span>
            <span className="stat-label">Sessions</span>
          </div>
          <div className="stat-box">
            <span disabled={loading} className="stat-number">{userInfo?.login_streak ?? 0}</span>
            <span className="stat-label">Day Streak</span>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        {games.games.map((game) => (
          <button
            key={game.uri}
            className={`tab ${activeTab === game.title ? 'active' : ''}`}
            onClick={() => setActiveTab(game.title)}
          >
            {game.title}
          </button>
        ))}
      </div>

      <div className="profile-section">
        {activeTab === 'PONG' ? (
          <div className="profile-stat-boxes">
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.pong_pc ?? 0}</span>
            <span className="stat-label">Plays</span>
          </div>
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.pong_avg ?? 0}</span>
            <span className="stat-label">Average Score</span>
          </div>
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.pong_hs ?? 0}</span>
            <span className="stat-label">High Score</span>
          </div>  
        </div>
        ) : (
          <div className="profile-stat-boxes">
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.shape_pc ?? 0}</span>
            <span className="stat-label">Plays</span>
          </div>
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.shape_wc ?? 0}</span>
            <span className="stat-label">Wins</span>
          </div>
          <div className="stat-box accent">
            <span disabled={loading} className="stat-number">{userInfo?.shape_hs ?? 0}</span>
            <span className="stat-label">Top Streak</span>
          </div>  
        </div>
        )}
      </div>
    </section>
  );
}

export default Profile;
