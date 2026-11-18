import { useEffect, useState } from 'react';
import axiosInstance from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import s from '../Auth/AuthPage.module.css';

const Profile = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        axiosInstance.get('/me/bookings').then(({ data }) => setBookings(data));
    }, []);

    return (
        <div className={s.wrapper}>
            <h2 className={s.title}>Welcome, {user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>

            <h3 style={{ marginTop: 32 }}>My bookings</h3>
            {bookings.length === 0 ? (
                <p>No bookings yet.</p>
            ) : (
                <ul>
                    {bookings.map(b => (
                        <li key={b.id}>
                            {b.brand} {b.model}, {b.year} — {b.date || 'no date'}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Profile;